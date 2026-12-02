# Content data

Everything the page shows from lists lives here; the markup only renders it. Texts are `{ "en": "...", "de": "..." }` pairs.

- `expertise.json`: the 11 fields. An item with `"confirm": true` is not on the earlier site and waits for the owner's confirmation (it is shown like the others).
- `tools.json`: tool groups and names (plain text).
- `cases.json`: the featured case studies. Fields: `title`, `client`, `category`, `challenge`, `role`, `approach`, `execution`, `images` (paths under `assets/cases/<case>/`). A field set to `null` shows the placeholder line "Content follows." until it is filled; nothing is invented.

Portfolio pictures are not listed here: drop them into `assets/portfolio/<category>/` (see its README).
