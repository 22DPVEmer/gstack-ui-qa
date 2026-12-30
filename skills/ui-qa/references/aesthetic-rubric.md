# Visual & Aesthetic QA Rubric (v1)

Use this rubric during `vision_only` and `hybrid` screenshot inspection so aesthetic judgments stay concrete, localized, and reproducible. Never report vague complaints ("looks dated" or "could be nicer") without naming the exact element, visual defect, and severity.

## 1. Truncation & Clipping
- **High**: Button label, nav item, metric figure, or form label is cut off mid-word or clips outside its container box.
- **Medium**: Single-word button or badge wraps awkwardly onto 2+ lines, or multi-line heading leaves an orphan character distorting alignment.

## 2. Spatial Overlap & Collision
- **High**: Any text overlaps sibling text, icon, badge, dropdown, or modal border; sticky header covers focused input or primary CTA.
- **Medium**: Card padding or gap collapses so adjacent controls touch (< 4px separation) or horizontal page scrollbar appears on target viewport.

## 3. Typography, Contrast & Dark/Light Integrity
- **High**: Text unreadable against background (e.g., light text on light surface after theme switch), missing glyph boxes (tofu / `□`), or broken image icon.
- **Medium**: Baseline misalignment between icon and label inside buttons/tabs, or mismatched font fallback in CJK/RTL copy.

## 4. Visual Hierarchy & Layout Balance
- **Medium**: Primary and secondary actions look identical or inverted in emphasis; grid columns misalign by > 6px; dense dashboard pushes primary controls completely below the fold (`1280x720`) due to oversized hero padding.
- **Low**: Noticeable whitespace imbalance across sibling cards or unstyled empty/loading state.

## False-Positive Guard
Do **not** flag:
- Intentional `overflow-x: auto` wide data tables or code blocks.
- Deliberate single-line ellipsis on long user-generated file names or URLs inside table cells unless key status/action text is lost.
- Minor subjective styling tastes unrelated to readability, alignment, hierarchy, or responsiveness.
