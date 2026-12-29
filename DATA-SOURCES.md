# Data sources, licences, and attribution

Kotoba contains separate works under separate licences. The MIT licence in `LICENSE` covers the
website's application code only; it does not relicense the vocabulary data, third-party fonts, or
the shuffle icon.

## Vocabulary data

The files in `data/` are a vocabulary-data snapshot derived from
[OpenJLPT](https://github.com/evanclan/OpenJLPT), licensed under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The source commit and download
date are recorded in [`data/manifest.json`](./data/manifest.json). The full CC BY-SA 4.0 legal
code is included in [`LICENSE-DATA.txt`](./LICENSE-DATA.txt). This licence applies to the
OpenJLPT-derived dataset and does not replace licences on identifiable upstream works.
Kotoba's recorded changes include AI-generated Vietnamese `vi` fields. When redistributing this
dataset or an adaptation, credit OpenJLPT and the applicable upstream sources, link the relevant
licences, identify changes, and follow the ShareAlike and other source-specific terms.

| Source | Use in Kotoba | Copyright and licence |
|---|---|---|
| [OpenJLPT](https://github.com/evanclan/OpenJLPT) | Curated vocabulary records and the upstream dataset structure | OpenJLPT contributors; CC BY-SA 4.0. The exact source revision is pinned in `data/manifest.json` and its [source notice](https://github.com/evanclan/OpenJLPT/blob/cc55e75f14e911fa2ad6eb4d6fdfdf93e8779c40/NOTICE.md). |
| [JMdict / EDRDG](https://www.edrdg.org/jmdict/j_jmdict.html) | Dictionary entry IDs and parts of speech; verification/correction of readings, forms, and glosses | Copyright © James William Breen and the Electronic Dictionary Research and Development Group; CC BY-SA 4.0 under the [EDRDG licence](https://www.edrdg.org/edrdg/licence.html). |
| [Jonathan Waller's JLPT resources](https://www.tanos.co.uk/jlpt/) | Community N5–N1 vocabulary-level assignments and English gloss data as identified by OpenJLPT | Attribution: Jonathan Waller. OpenJLPT identifies this source as CC BY but does not specify a version; the project relies on OpenJLPT's published licensing notice. |
| [Tatoeba](https://tatoeba.org) | Japanese example sentences and their English translations | Copyright remains with the individual contributors; CC BY 2.0 FR. Each example retains its `tatoeba_id`; the site links that ID to the Tatoeba record and contributor information. See the [licence](https://creativecommons.org/licenses/by/2.0/fr/). |

Kotoba uses the vocabulary portion of OpenJLPT. It does not include the upstream project's
KANJIDIC2 kanji dataset, KanjiVG diagrams, grammar dataset, or corrections files.

## JLPT level note

The Japan Foundation / JLPT organisation does not publish official N5–N1 vocabulary lists.
These vocabulary levels are community-based approximations, not official exam guidance.

### Vietnamese translations

Vietnamese `vi` fields are project translations generated with AI and are distributed
as part of the OpenJLPT-derived dataset under CC BY-SA 4.0 where that licence applies. AI
generation alone does not make a translation copyright-free or remove rights in the source text:
a translation of a Tatoeba sentence or dictionary text can be an adaptation. The applicable
upstream licences permit adaptations subject to their terms; Kotoba preserves the Tatoeba IDs
and links to the original records, and identifies Vietnamese example translations in the
interface. Each upstream work remains subject to its own licence.

The site footer links to this notice. Tatoeba source links shown with examples point to the
sentence records, where contributor attribution is available. Kotoba is not endorsed by JLPT,
EDRDG, Tatoeba, or OpenJLPT.

## Website code, fonts, and icon

- **Application code** (`index.html`, `app.js`, and `styles.css`): MIT; see `LICENSE`.
- **DM Sans**: Copyright © 2014 The DM Sans Project Authors. **Noto Sans JP**: Copyright
  © 2014–2021 Adobe. Both are loaded from Google Fonts at runtime, not bundled in this repository,
  and are licensed under the SIL Open Font License 1.1 ([DM Sans licence](https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/OFL.txt);
  [Noto Sans JP licence](https://raw.githubusercontent.com/google/fonts/main/ofl/notosansjp/OFL.txt)).
- **`shuffle.png`**: rasterized from Font Awesome Free 6.7.2's
  [`shuffle` solid icon](https://github.com/FortAwesome/Font-Awesome/blob/6.7.2/svgs/solid/shuffle.svg)
  by Fonticons, Inc. (Copyright © 2024 Fonticons, Inc.); licensed under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The PNG was exported with Inkscape.

The page's inline interface SVGs are part of the MIT-licensed application code. No other
third-party images or JavaScript libraries are bundled.

The site footer links to this notice. The repository includes the MIT code licence and the full CC BY-SA 4.0 data licence. The
remaining licence texts are linked above. Font binaries are served by Google Fonts and are not
bundled here; the Font Awesome icon is bundled as `shuffle.png` under its separately noted
CC BY 4.0 licence.

## Data freshness

The current snapshot date and OpenJLPT source revision are in `data/manifest.json`. EDRDG
requires dictionary data in software and online services to be kept current, with a procedure
for checking for newer releases at least monthly; see its
[licence terms](https://www.edrdg.org/edrdg/licence.html). This repository does not automatically
sync upstream data. Maintainers must check OpenJLPT/JMdict at least monthly, update the snapshot
and manifest when a newer release is available, preserve the source-specific attributions and
translation alignment, and run `node scripts/validate-data.mjs` before publishing.
