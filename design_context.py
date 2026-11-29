"""Explicit, versioned design context for the isolated daily Copilot sessions."""
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
REQUIRED = (
    "PRODUCT.md",
    "EDITORIAL.md",
    ".github/skills/impeccable/reference/craft-floor.md",
    ".github/skills/impeccable/reference/critique-rubric.md",
)


def files():
    paths = [HERE / name for name in REQUIRED]
    if (HERE / "DESIGN.md").exists():
        paths.append(HERE / "DESIGN.md")
    return paths


def load():
    parts = [
        "## Required Agent Field Notes design context\n"
        "PRODUCT.md governs product truth; EDITORIAL.md governs the current editorial brief and "
        "committed identity; DESIGN.md, when present, records the existing visual system. "
        "Apply the Impeccable references within that brief, not as permission to redesign the fixed template. "
        "This is a media-generation pipeline, not an interactive website: navigation, hover, "
        "responsive page layouts and controls are not required in a GIF. "
        "Evaluate only evidence supplied to you. Settled scene screenshots do not prove motion quality "
        "or reduced-motion behavior. Do not claim to run tools, load other files or invoke skills. "
        "Keep the calling prompt's JSON response contract."
    ]
    for path in files():
        text = path.read_text().strip()
        if not text:
            raise ValueError(f"Required design context is empty: {path.relative_to(HERE)}")
        parts.append(f"### {path.relative_to(HERE).as_posix()}\n\n{text}")
    return "\n\n".join(parts)
