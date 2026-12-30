# Local Dev i18n & RTL QA Checklist

Combine Layer-1 deterministic DOM probes with Layer-2 Gemini multimodal screenshot inspection:

## Layer 1 (Deterministic — `dom-probes.js`)
- Raw translation keys exposed in visible UI (`common.submit`, `auth.login_title`, `MISSING_KEY`).
- Uninterpolated template variables (`{{count}}`, `%{name}`, `${id}`, `undefined`, `NaN`, `[object Object]`).
- Missing `<html lang="...">` attribute.
- RTL script (Arabic/Hebrew/Persian) rendered without `dir="rtl"`.
- Horizontal overflow (`scrollWidth > clientWidth`) and clipped text boxes caused by text expansion (e.g. German/French/Russian strings 25–40% longer than English/Chinese).

## Layer 2 (Multimodal Visual — Gemini)
- Mixed-language leaks that regex cannot catch (e.g. an English error toast, modal title, or placeholder still showing inside a Chinese or German view).
- Unnatural machine translation or truncated idioms inside buttons/tabs.
- Regional formatting mismatches (dates `MM/DD` vs `YYYY-MM-DD`, decimal/thousand separators, currency symbols).
- CJK / Arabic / Cyrillic fallback font mismatches or missing glyph boxes.
- RTL mirroring defects: back/next chevron arrows pointing the wrong direction, sidebar/text alignment still stuck left-aligned.
