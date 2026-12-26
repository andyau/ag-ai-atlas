# Ag AI Atlas

A searchable catalogue of AI in agriculture: research and models, open software and datasets, businesses, programs and policy, and outlook pieces. Global coverage, with Australian entries marked.

First pass compiled 28 October 2026 from web sources. Each entry links to where it came from.

## Live page

https://andyau.github.io/ag-ai-atlas/

## Use

Open `index.html` in a browser. There is no build step. Fonts load from Google Fonts and fall back to system fonts offline.

## Adding entries

Entries are objects in the `E` array inside the `<script>` block of `index.html`:

```js
{t:"Title", k:"Research", r:["Australia"], d:"2026-06", s:"One or two sentence summary.", u:"https://source.example", n:"Source name"}
```

- `k` is one of: Research, Software & data, Business, Program & policy, Outlook
- `r` is a list of regions
- `d` is `YYYY-MM` or `YYYY`

## Known gaps

Livestock health and genetics, Earth-observation and forecasting models, regulation and data ownership, horticulture and viticulture vision, and more Australian startups. Several 2026 items are preprints or press coverage and need checking before citing.
