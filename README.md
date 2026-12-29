# Kotoba

Kotoba is a Vietnamese-language, read-only Japanese vocabulary browser for JLPT N5–N1. It is a static website: vocabulary is committed as JSON, served as files by GitHub Pages, and updated only by changing and pushing repository files. The browser has no database connection or write API.

## Features

- Browse all five JLPT levels (7,808 vocabulary entries), one randomly selected word at a time.
- Search by Japanese spelling, kana reading, romaji, or English/Vietnamese meanings and glosses.
- Read example sentences with furigana and English or Vietnamese translations; sentences without source-provided furigana are identified clearly.
- Expand sense details to see glosses, part-of-speech labels, usage notes, and labels for dictionary metadata.
- Switch between `VI` and `EN`; the language preference is saved on the current device. Vietnamese is enabled for a JLPT level only when its examples, word meanings, sense glosses, and notes are fully translated.
- Open each Tatoeba example's source and contributor attribution.
- Use a mobile-first responsive interface with sticky level navigation and search.
- Switch between light/dark themes, follow the system setting by default, and navigate with the keyboard.
- See loading, offline/error, and empty-search states; motion respects reduced-motion settings.
- Return to the top of the page with the floating back-to-top button.
- Search within the selected level and choose another random matching word.

The source dataset contains examples for 7,275 entries; 6,375 entries have at least one furigana-annotated example. Entries or sentences without source-provided examples or furigana are labeled in the app rather than filled with invented material. The `VI`/`EN` control changes example translations, meanings, sense glosses, and notes; POS and usage codes are preserved and shown with translated labels.

## Run locally

Serve this folder over HTTP (the app uses `fetch` to read JSON files):

```powershell
python -m http.server 8000
```

Open <http://localhost:8000>.

## Publish on GitHub Pages

Push this repository to GitHub with the default branch named `main`. In **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The workflow at `.github/workflows/pages.yml` validates the static data and deploys the site on every push to `main`.

## Data sources and licensing

The vocabulary is based on [OpenJLPT](https://github.com/evanclan/OpenJLPT), which reconciles word entries with the [JMdict project](https://www.edrdg.org/jmdict/j_jmdict.html), uses community JLPT level lists, and includes example sentences from [Tatoeba](https://tatoeba.org). The OpenJLPT-derived vocabulary dataset is distributed under **CC BY-SA 4.0**; individual Tatoeba examples retain their original **CC BY 2.0 FR** terms. See [DATA-SOURCES.md](./DATA-SOURCES.md) and [LICENSE-DATA.txt](./LICENSE-DATA.txt) for source-specific attribution and licence terms.

JLPT does not publish an official N5–N1 vocabulary list. The level labels are community-based approximations, not official exam guidance. This project does not claim endorsement by JLPT, EDRDG, Tatoeba, or OpenJLPT.

The website's application code is MIT-licensed; see [LICENSE](./LICENSE). Third-party fonts and the shuffle icon have separate licences documented in [DATA-SOURCES.md](./DATA-SOURCES.md).
