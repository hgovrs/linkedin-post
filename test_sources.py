import io
import unittest
import urllib.error
from datetime import datetime, timedelta, timezone
from email.utils import format_datetime
from unittest.mock import patch

import sources

NOW = datetime.now(timezone.utc)
FEED = "https://blog.github.com/changelog/feed/"


def rss(*items):
    body = "".join(
        f"<item><title>{title}</title><link>{link}</link><pubDate>{format_datetime(when)}</pubDate>"
        + "".join(f"<category><![CDATA[{c}]]></category>" for c in categories) + "</item>"
        for title, link, when, categories in items)
    return f'<?xml version="1.0"?><rss version="2.0"><channel>{body}</channel></rss>'


def not_found(url):
    return urllib.error.HTTPError(url, 404, "Not Found", {}, io.BytesIO())


class FeedTests(unittest.TestCase):
    def fetch(self, pages):
        requested = []

        def get(url, timeout=30):
            requested.append(url)
            page = pages[url]
            if isinstance(page, Exception):
                raise page
            return page
        return requested, get

    def test_site_wide_feed_is_paged_back_and_keeps_only_copilot_items(self):
        pages = {
            FEED: rss(("New in the Copilot app", "https://blog.github.com/changelog/2026-12-09-a/", NOW - timedelta(days=1), ["Improvement", "Copilot"]),
                      ("Dependabot change", "https://blog.github.com/changelog/2026-12-08-b", NOW - timedelta(days=2), ["Supply Chain Security"])),
            FEED + "?paged=2": rss(("Older Copilot app change", "https://github.blog/changelog/2026-11-30-c", NOW - timedelta(days=10), ["Copilot"]),
                                   ("Out of the window", "https://blog.github.com/changelog/2026-10-01-d", NOW - timedelta(days=40), ["Copilot"])),
        }
        requested, get = self.fetch(pages)
        errors = []
        with patch.object(sources, "get", get):
            items = list(sources.feed_items("GitHub Changelog", FEED, NOW - timedelta(days=30), errors))
        self.assertEqual([i["url"] for i in items], ["https://blog.github.com/changelog/2026-12-09-a",
                                                     "https://blog.github.com/changelog/2026-11-30-c"])
        self.assertEqual(requested, [FEED, FEED + "?paged=2"])  # stops once a page reaches past the window
        self.assertEqual(errors, [])

    def test_end_of_feed_is_not_an_error_but_a_broken_feed_is(self):
        recent = rss(("Copilot app change", "https://blog.github.com/changelog/2026-12-09-a", NOW, ["Copilot"]))
        _, get = self.fetch({FEED: recent, FEED + "?paged=2": not_found(FEED + "?paged=2")})
        errors = []
        with patch.object(sources, "get", get):
            self.assertEqual(len(list(sources.feed_items("GitHub Changelog", FEED, NOW - timedelta(days=30), errors))), 1)
        self.assertEqual(errors, [])

        _, get = self.fetch({FEED: not_found(FEED)})
        with patch.object(sources, "get", get):
            self.assertEqual(list(sources.feed_items("GitHub Changelog", FEED, NOW - timedelta(days=30), errors)), [])
        self.assertEqual(errors, ["GitHub Changelog (page 1): HTTPError"])


class CoverageTests(unittest.TestCase):
    def test_story_saved_under_the_old_domain_is_not_offered_again(self):
        state = {"editions": [{"source_url": "https://github.blog/changelog/2026-12-01-covered/#only-section"}]}
        self.assertEqual(sources.covered(state), {"https://blog.github.com/changelog/2026-12-01-covered#only-section"})
        article = '<h1>Title</h1><p>The Copilot app can now do this.</p><h2 id="only-section">Only section</h2><p>Details.</p>'
        pages = {
            FEED: rss(("New story", "https://blog.github.com/changelog/2026-12-09-new", NOW - timedelta(days=1), ["Copilot"]),
                      ("Covered story", "https://blog.github.com/changelog/2026-12-01-covered/", NOW - timedelta(days=9), ["Copilot"])),
            FEED + "?paged=2": not_found(FEED + "?paged=2"),
            "https://blog.github.com/changelog/2026-12-09-new": article,
            "https://blog.github.com/changelog/2026-12-01-covered": article,
        }
        _, get = FeedTests.fetch(None, pages)
        with patch.object(sources, "get", get), patch.object(sources, "FEEDS", [("GitHub Changelog", FEED)]):
            cands, errors = sources.candidates(state)
        self.assertEqual([c["url"] for c in cands], ["https://blog.github.com/changelog/2026-12-09-new"])
        self.assertEqual(errors, [])


if __name__ == "__main__":
    unittest.main()
