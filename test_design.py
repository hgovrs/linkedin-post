import json
import pathlib
import tempfile
import unittest
from unittest.mock import AsyncMock, MagicMock, Mock, patch

import daily
import design_context
import writer


class DesignContextTests(unittest.TestCase):
    def test_prompts_load_confirmed_context_and_impeccable(self):
        for prompt in (writer.system_prompt(), writer.reviewer_prompt()):
            self.assertIn("<!-- impeccable:product-schema 1 -->", prompt)
            self.assertIn("## Required Agent Field Notes design context", prompt)
            self.assertIn("# Craft floor", prompt)
            self.assertIn("# Critique rubric", prompt)
        self.assertNotIn("{EXAMPLE_SPEC}", writer.system_prompt())

    def test_context_is_required_and_read_fresh(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            with patch.object(design_context, "HERE", root), patch.object(design_context, "REQUIRED", ("PRODUCT.md",)):
                with self.assertRaises(FileNotFoundError):
                    design_context.load()
                path = root / "PRODUCT.md"
                path.write_text("confirmed audience")
                self.assertIn("confirmed audience", design_context.load())
                path.write_text("updated audience")
                self.assertIn("updated audience", design_context.load())
                path.write_text("")
                with self.assertRaisesRegex(ValueError, "empty"):
                    design_context.load()

    def test_invalid_or_empty_rejection_is_not_approval(self):
        for verdict in (
            {"ok": False}, {"ok": False, "problems": [{}]},
            {"ok": True, "problems": [{"kind": "design"}]}, {"ok": "true"},
        ):
            with self.subTest(verdict=verdict), self.assertRaises(ValueError):
                writer.review_verdict(json.dumps(verdict))
        problem = {"kind": "design", "where": "teaser", "text": "title",
                   "issue": "overlaps the arrow", "fix": "shorten the title"}
        self.assertFalse(writer.review_verdict(json.dumps({"ok": False, "problems": [problem]}))["ok"])


class DesignGateTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = pathlib.Path(self.tmp.name).resolve()
        (self.root / "template").mkdir()
        (self.root / "fonts").mkdir()
        self.rel = "issues/001-example"
        self.issue = self.root / self.rel
        (self.issue / "dist").mkdir(parents=True)
        for name in ("gif.py", "design_context.py", "writer.py", "prompts/writer.md",
                     "prompts/reviewer.md", "prompts/design-reviewer.md", *design_context.REQUIRED):
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text("context")
        (self.issue / "spec.json").write_text("{}")
        (self.issue / "caption.txt").write_text("caption")
        (self.issue / "meta.json").write_text('{"issue": 1, "format": "gif"}')
        self.gif = self.issue / "dist/agent-field-notes-001.gif"
        self.gif.write_bytes(b"rendered GIF")
        for n in range(5):
            (self.issue / f"dist/scene-{n}.png").write_bytes(b"rendered scene")
        for obj in (daily, design_context):
            patcher = patch.object(obj, "HERE", self.root)
            patcher.start()
            self.addCleanup(patcher.stop)

    def approved_plan(self):
        return {"action": "schedule", "issue_dir": self.rel, "refresh": [],
                "design_approved": {self.rel: daily.design_hash(self.issue)}}

    def test_approval_is_invalidated_by_context_or_media_change(self):
        for changed in (self.root / "PRODUCT.md", self.gif):
            plan = self.approved_plan()
            daily.require_design_approval(plan, self.rel)
            changed.write_bytes(changed.read_bytes() + b" changed")
            with self.assertRaisesRegex(RuntimeError, "stale"):
                daily.require_design_approval(plan, self.rel)

    def test_unapproved_post_never_reaches_zernio(self):
        zernio = Mock()
        with self.assertRaisesRegex(RuntimeError, "missing"):
            daily.schedule_new(zernio, {"issue_dir": self.rel}, {}, daily.now(), False)
        zernio.create_post.assert_not_called()

    def test_rejected_refresh_keeps_approved_post_and_is_not_reviewed_again(self):
        plan = self.approved_plan()
        plan["action"] = "none"
        plan["refresh"] = [self.rel]
        with patch.object(daily, "work", return_value=plan), patch.object(daily, "render", return_value=({}, [])), \
                patch.object(writer, "review_design", new=AsyncMock(return_value=({"ok": False}, ["bad layout"]))):
            daily.ensure_rendered()
        self.assertNotIn(self.rel, plan["design_approved"])
        self.assertEqual(plan["design_rejected"][self.rel]["problems"], ["bad layout"])
        edition = {"slug": "001-example", "status": "scheduled", "format": "gif", "post_id": "p", "content_hash": "old",
                   "scheduled_for": (daily.now() + daily.timedelta(days=1)).isoformat()}
        self.assertTrue(daily.needs_refresh(edition, daily.now()))
        zernio = Mock()
        with patch.object(daily, "save_state"):
            self.assertEqual(daily.refresh(zernio, plan, {"editions": [edition]}, daily.now(), False), [])
        zernio.update_post.assert_not_called()
        self.assertFalse(daily.needs_refresh(edition, daily.now()))
        (self.issue / "caption.txt").write_text("fixed caption")
        self.assertTrue(daily.needs_refresh(edition, daily.now()))

    def test_valid_review_approves_refresh_and_current_new_edition_is_not_repeated(self):
        plan = self.approved_plan()
        with patch.object(daily, "work", return_value=plan), patch.object(daily, "render") as render, \
                patch.object(writer, "review_design", new=AsyncMock()) as review:
            daily.ensure_rendered()
            render.assert_not_called()
            review.assert_not_called()
        plan["refresh"] = [self.rel]
        with patch.object(daily, "work", return_value=plan), patch.object(daily, "render", return_value=({}, [])), \
                patch.object(writer, "review_design", new=AsyncMock(return_value=({"ok": True}, []))) as review:
            daily.ensure_rendered()
            review.assert_awaited_once()
        daily.require_design_approval(plan, self.rel)

    def test_missing_media_is_regenerated_instead_of_reusing_approval(self):
        plan = self.approved_plan()
        self.gif.unlink()

        def render(_):
            self.gif.write_bytes(b"new rendered GIF")
            return {}, []

        with patch.object(daily, "work", return_value=plan), patch.object(daily, "render", side_effect=render), \
                patch.object(writer, "review_design", new=AsyncMock(return_value=({"ok": True}, []))):
            daily.ensure_rendered()
        daily.require_design_approval(plan, self.rel)


class IsolatedReviewTests(unittest.TestCase):
    def run_review(self, replies):
        with tempfile.TemporaryDirectory() as tmp:
            issue = pathlib.Path(tmp)
            (issue / "spec.json").write_text("{}")
            (issue / "caption.txt").write_text("caption")
            session = MagicMock()
            session.__aenter__.return_value = session
            session.ask = AsyncMock(side_effect=replies)
            session.config = "checked model"
            with patch.object(writer, "contact_sheet", return_value=(b"scene evidence", ["scene"] * 5)), \
                    patch.object(writer, "Session", return_value=session) as factory:
                result = asyncio.run(writer.review_design(issue))
            self.assertIn("# Craft floor", factory.call_args.kwargs["system"])
            self.assertIn("<!-- impeccable:product-schema 1 -->", factory.call_args.kwargs["system"])
            self.assertEqual(session.ask.call_args.kwargs["attachments"][0]["displayName"], "scenes.jpg")
            return result

    def test_concrete_design_rejection_is_retained(self):
        problem = {"kind": "design", "where": "teaser", "text": "arrow",
                   "issue": "covers the title", "fix": "move the arrow"}
        report, problems = self.run_review([json.dumps({"ok": False, "problems": [problem]})])
        self.assertFalse(report["ok"])
        self.assertIn("covers the title", problems[0])

    def test_malformed_rejections_never_become_approval(self):
        with self.assertRaisesRegex(RuntimeError, "valid verdict"):
            self.run_review(['{"ok": false}', '{"ok": false, "problems": []}'])

    def test_template_findings_are_advice_not_blockers(self):
        template = {"kind": "design", "scope": "template", "where": "footer", "text": "sources",
                    "issue": "chrome is small", "fix": "raise it"}
        edition = {**template, "scope": "edition", "issue": "chip wraps alone", "fix": "shorten it"}
        report, problems = self.run_review([json.dumps({"ok": False, "problems": [template]})])
        self.assertEqual(problems, [])
        self.assertIn("chrome is small", report["advice"][0])
        report, problems = self.run_review([json.dumps({"ok": False, "problems": [template, edition]})])
        self.assertEqual(len(problems), 1)
        self.assertIn("chip wraps alone", problems[0])


class HookQuestionTests(unittest.TestCase):
    def problems(self, lines, caption):
        cand = {"id": 1, "url": "https://github.blog/changelog/x", "sections": [], "text": "article"}
        reply = {"status": "ok", "candidate": 1, "caption": caption,
                 "spec": {"hook": {"lines": lines, "tease": "Now the Copilot app ==does this=="}}}
        return " | ".join(writer.validate(reply, [cand], set(), {"https://code.claude.com/docs/en/x": "doc"}))

    def test_shout_and_caption_must_ask_and_end_with_a_question(self):
        found = self.problems(["Copilot app", "got *serious*"],
                              "Copilot app got serious.\n\nBody text.\n\nThe GIF walks you through it.\n\n#GitHubCopilot")
        self.assertIn("hook.lines: the shout is a provocative question", found)
        self.assertIn("caption: the first line asks", found)
        self.assertIn("caption: end with a question", found)

    def test_provocative_questions_pass_and_hashtags_are_not_the_closing_line(self):
        found = self.problems(["Is Claude", "*really* all", "that?"],
                              "Is Claude really all that? Not for this one.\n\nBody text.\n\n"
                              "Copilot or Claude Code for your PRs? Tell me why in the comments.\n\n#GitHubCopilot #DevTools")
        self.assertNotIn("question", found)


class GlanceRuleTests(unittest.TestCase):
    """The GIF is read at a glance: short labels on screen, the details (and the prompt to copy) in the caption."""

    def edition(self):
        spec = json.loads((writer.HERE / "prompts/example-spec.json").read_text())
        spec["compare"] = {"question": "Wait, but how does Claude Code do it?", "with": "Claude Code", "with_icon": "i-term",
                           "rows": [{"icon": "i-globe", "name": "Apps", "copilot": "Chrome+Edge", "claude": "Chrome", "edge": True},
                                    {"icon": "i-desktop", "name": "Setup", "copilot": "Built in", "claude": "Built in", "edge": False}],
                           "headline": "Same idea. *More browsers.*"}
        prompt = spec["try"]["prompt"].replace("\n\n", " ")
        caption = (f"Still on Claude Code? Hear me out.\n\n{'word ' * 120}\n\nWhat I'd try first: \"{prompt}\"\n\n"
                   "Copilot or Claude Code for testing? Tell me why in the comments.\n\n#GitHubCopilot")
        article = "Browser use: the Copilot app can now drive Chrome or Edge for you. It is in public preview and off by default."
        claude = "Claude Code connects to Chrome with the /chrome command. It can read the page you have open."
        facts = [{"source": "copilot", "claim": "a", "quote": "the Copilot app can now drive Chrome or Edge for you"},
                 {"source": "copilot", "claim": "b", "quote": "It is in public preview and off by default"},
                 {"source": "claude", "claim": "c", "quote": "Claude Code connects to Chrome with the /chrome command"},
                 {"source": "claude", "claim": "d", "quote": "It can read the page you have open"}]
        cand = {"id": 1, "url": "https://github.blog/changelog/x", "sections": [], "text": article}
        reply = {"status": "ok", "candidate": 1, "source_url": cand["url"], "claude_url": "https://code.claude.com/docs/en/chrome",
                 "slug": "the-refresh-test", "spec": spec, "caption": caption, "facts": facts}
        return reply, [cand], set(), {"https://code.claude.com/docs/en/chrome.md": claude}

    def test_example_spec_passes_the_glance_rule(self):
        self.assertEqual(writer.validate(*self.edition()), [])

    def test_dates_links_full_names_and_explanations_stay_off_screen(self):
        reply, *rest = self.edition()
        s = reply["spec"]
        s["topic"] = "GitHub Copilot app · browser"
        s["new"]["chips"][1] = "Nov 17, 2026"
        s["new"]["summary"] = "The Copilot app can now click through a web app."
        s["setup"]["steps"][0] = "Get it at github.com/features/copilot"
        s["try"]["prompt"] = "x" * 121
        s["compare"]["takeaway"] = "**Fewer steps.** Everything stays in one app."
        found = " | ".join(writer.validate(reply, *rest))
        for message in ('topic: on screen, say "Copilot app"', "new.chips[1]: no dates", "new.summary: remove it",
                        "setup.steps[0]: no links", "try.prompt has 121 chars", "compare.takeaway: remove it"):
            self.assertIn(message, found)

    def test_caption_quotes_the_prompt_word_for_word(self):
        reply, *rest = self.edition()
        reply["caption"] = reply["caption"].replace("Refresh once.", "Reload it.")
        self.assertIn("caption: quote try.prompt word for word", " | ".join(writer.validate(reply, *rest)))


if __name__ == "__main__":
    unittest.main()
import asyncio
