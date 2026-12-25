# Silsilah: tree of life

A zoomable map of 403 living and extinct groups. The orange line runs from the first shared ancestor to us.

Live: https://yonaa.github.io/silsilah/ and the human timeline, https://yonaa.github.io/silsilah/human.html

- Scroll, pinch or use the buttons to zoom from the whole tree to a single group. Drag to look around.
- Search for a living thing and choose **Show where we split** to see how it is related to us.
- 74 groups show when their branches split, as a range from published studies. The other groups show which dated groups they fall between, where possible.
- The human timeline shows 24 kinds of early humans, and who was alive at any moment.

## Limits

This is a personal project, not reviewed by a biologist. The groups are a selection from more than 2 million species. Where many branches leave one point, their order is simplified or not settled. Many studies were read as abstracts only. Ancestor lines on the human timeline summarise common proposals, and most are debated.

## Data

- Names, places in the tree and species counts: [Open Tree of Life](https://opentreeoflife.github.io/) (Hinchliff et al. 2015), CC0.
- Dates and descriptions: `src/dates.txt`, `src/facts.txt` and `src/human.txt`, each line with its source. The page links to every study.
- Human species dates also use the [Smithsonian Human Origins](https://humanorigins.si.edu/evidence/human-fossils/species) pages.

## Build and check

`node build.js` makes `index.html` and `human.html` from `src/`, with nothing to install. `node check.mjs` and `node check-human.mjs` need Playwright and Chrome (`PW` = a file in a folder that has Playwright). `node src/check.mjs` compares the names with the Open Tree of Life.

Libre Franklin is under the SIL Open Font License 1.1.
