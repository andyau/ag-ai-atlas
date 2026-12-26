# Ag AI Atlas

A searchable catalogue of AI in agriculture: research and models, open software and datasets, businesses, programs and policy, and outlook pieces. Global coverage, with Australian entries marked.

First pass compiled 28 October 2026 from web sources. Each entry links to where it came from.

## Live page

https://andyau.github.io/ag-ai-atlas/

## Use

The page is `index.html`. It loads its entries from `data/entries.json`, so it needs a web server rather than a double-click on the file. GitHub Pages does this for you. To run it locally:

```
python3 -m http.server 8000
```

then open http://localhost:8000. There is no build step. Fonts load from Google Fonts and fall back to system fonts offline.

## Files

- `index.html`: the page (search, filters, layout)
- `data/entries.json`: all entries
- `scripts/validate.js`: checks the data file

## Adding entries

Add an object to the array in `data/entries.json`:

```json
{
  "title": "Title",
  "type": "Research",
  "regions": ["Australia"],
  "date": "2026-06",
  "summary": "One or two sentence summary.",
  "url": "https://source.example",
  "source": "Source name"
}
```

- `type` is one of: Research, Software & data, Business, Program & policy, Outlook
- `regions` is a list, for example Australia, Global, Europe, Asia, Africa, North America
- `date` is `YYYY-MM` or `YYYY`

Then run `node scripts/validate.js`. It checks required fields, allowed types, `https://` links and duplicate titles, and warns when a link is reused.

## Known gaps

Livestock genetics and breeding AI, Australian Earth-observation platforms and operational forecasting, overseas farm data rules and state-level data rules, protected cropping and robotic harvesting, and Australian startups without announced funding. Several 2025 and 2026 items are preprints or press coverage and need checking before citing.
