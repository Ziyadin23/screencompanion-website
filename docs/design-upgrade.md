# ScreenCompanion visual upgrade

The existing Astro site keeps its cyan/blush identity, self-hosted Manrope, English and Russian routes, complete product information and published download destinations. No dependencies were added.

The upgrade uses the supplied Taste, Impeccable and Emil design-engineering guidance. Playwright MCP was used for browser checks. No Figma frame was supplied; the implementation was developed in the existing project.

## What changed

| Before | After | Why |
| --- | --- | --- |
| Heavy outlined navigation and a static SVG desktop scene | Plain navigation and a working pair of question/answer panes | Show what the product does and let visitors try the shortcut |
| 13px running text and many 9–12px labels | 18px desktop/tablet and 16px phone body text; metadata at least 13px | Improve reading and touch use |
| Three outlined icon cards | Three complete capability rows with original HTML interface previews | Put the product beside each explanation |
| Small provider-name grid | Large provider list on an ink field | Make the six real choices easy to scan |
| Compact setup columns | Three stages with growing color panels and full instructions | Give each stage a distinct place in the sequence |
| Static controls | Press feedback, origin-aware menu entry, section entrances and keyboard/reduced-motion support | Confirm actions without delaying repeated keyboard work |

The demo contains three deterministic examples: the existing equation `2x + 6 = 14`, a JavaScript sum returning `6`, and a Russian-to-English translation. Its caption identifies it as an example. The button, Enter, and Ctrl + Alt + Space while focused in the preview cycle these examples. It never captures the visitor's screen or contacts an AI provider. Without JavaScript, the first example stays readable and the inactive button stays hidden.

## Direction and adaptations

Taste dealt **Colour chapters**, seed **1872995741**, with palette and type preserved. The idea is: **SC's screen question and compact answer become companion panes carried through the color chapters.** The live shortcut preview makes that relationship tangible.

The interface fragments use **Achromatic ledger**, seed **844328395**: neutral chrome, the SC name, legible content, and no invented activity statistics.

The script redrew these section blueprints to fit the existing content:

- Features: mosaic to passing rows, because there are three complete capabilities rather than eight tile-sized facts; all three are retained.
- Setup: timed progress band to growing tiles, because no verified stage durations exist.
- Privacy/about: long highlighted biography to facts and a paragraph, because the content is a privacy statement rather than a team story.
- Download: giant single-word link to an inverted closing statement, keeping EXE, ZIP, release notes and requirements available.
- Footer: contact headline to wordmark and links, because no support email or phone was provided.

The showcase slot carries the six real provider names rather than an invented product toggle. House rules take precedence over blueprint minimum heights, so short chapters fit their actual information. The signature entrance settles the companion panes from a small scale and vertical offset; individual section parts then enter in reading order. There are no pinned scroll scenes or continuous decorative loops.

## Verification

Checks ran against the production build served at `http://localhost:4322/` and `/ru/`.

| Measurement | Before, English baseline | Final, English and Russian |
| --- | --- | --- |
| Taste source lint | 2 FAIL, 3 WARN | 0 FAIL, 0 WARN |
| Taste browser inspection | 8 FAIL, 6 WARN | 0 FAIL, 4 WARN per language |
| Desktop body size | 13px | 18px |
| Phone body size | 13px | 16px |
| Interface pictures at desktop width | 0 | 5 HTML fragments large enough to count |
| Elements with observed motion, desktop | 0 | 49; travel disabled for reduced motion |
| JavaScript console errors in inspection | 0 | 0 |

`npm run check` completed with no errors, warnings or hints. `npm run build` succeeded. All **13** generated-site tests passed. `git diff --check` passed.

Playwright checked both languages at **1440, 1024, 768, 390 and 320px**. The final pages have no horizontal page overflow, no headings longer than two lines at those widths, equal computed section padding and named controls. Browser checks exercised the demo button, Enter, the focused shortcut, menu Escape/focus restoration, link/outside/desktop-resize closing, all six exclusive FAQ disclosures and language links. Reduced-motion checks found no running animations after interaction. Touch emulation exercised the preview and menu. JavaScript-disabled checks exercised the static demo, native menu, FAQ and language switching.

In the default-motion JavaScript-disabled context, Playwright's automatic frame-stability wait stalled during CSS scrolling. The FAQ pointer check was completed using its measured, visible hit target; native keyboard language navigation and the reduced-motion no-script path also passed. This was a test-harness limitation, not a product exception.

Every final inspection image was opened: the fold and every full-page contact sheet for desktop, tablet and phone in both languages. Additional menu, reduced-motion and no-script captures were reviewed. Local artifacts are in `.taste-skill/before/`, `.taste-skill/after/` and `.taste-skill/after-ru/` and are ignored by Git.

The four remaining browser warnings are intentional or disclosed:

- No photos: the software is demonstrated through original interface fragments; unrelated laptop photography would provide less evidence.
- No footage: no recording of the shipped application was supplied; the live example carries the workflow.
- Measured text margins: the probe reports 32/55px on desktop and 24/47px on tablet because it measures percentile bounds of text and icons. All section frames use equal computed padding; phone text margins measure 20/20px.
- Closing composition: the download action and its alternatives sit together on the left, making the closing chapter the page's one deliberate open composition. This remains the weakest desktop section.

Browser coverage is Chromium with desktop, phone and touch emulation. No Safari, Firefox, physical-device or screen-reader run is claimed.

## Final critique

ROUND 2
Seen in one second: a large screen-question headline and its companion answer pane.
Idea (one sentence): SC's source question and answer become companion panes across the page's color chapters.
Live thing: the localized shortcut preview cycles three meaningful example questions and answers.
Layout words by section: hero=stage / features=passing rows / providers=type list / setup=growing tiles / privacy=facts / faq=filled disclosures / download=open statement / footer=wordmark.
Scores: design 7.5 · usability 8 · creativity 7 · content 8 → overall 7.6
Caps applied: creativity held at 7 because the two-pane demonstration is a familiar software pattern; the closing field is accepted as the single deliberate open composition.
Top three remaining limitations, with the screenshot where each is visible:
1. `after/desktop-page-02.jpg`: the closing chapter has more empty space on the right than the other chapters; kept as the one deliberate rest, with the action and its conditions grouped together.
2. `after/tablet-page-01.jpg`: the feature-row text is less tightly grouped than on desktop and phone; readable and aligned, but less decisive at this intermediate width.
3. `after/desktop-fold.jpg`: interface fragments are illustrative, not captures of the released app; real application screenshots or footage would strengthen product fidelity.

## Assets and sample content

No found photographs, bundled photographs, generated images, clips or archival pictures were used. Therefore there are no new external-image credits or source licenses to list, and no photo-credit line was added. The original SVG desktop illustration remains in the repository for reference but is no longer rendered. Original HTML previews supply the product imagery.

Manrope and Octicons notices remain in `public/manrope-license.txt` and `public/octicons-license.txt`.

The three demo questions, answer wording, example panel font size (18), transparency (90%), color swatches, masked key and OpenAI selection are illustrative content, not asserted application defaults. Keep them as examples or replace them with verified captures before representing these views as exact release screenshots. No testimonials, ratings, customers, press, usage figures or performance claims were invented.

The existing release and product information remains sourced from the project's content and [ScreenCompanion repository](https://github.com/Ziyadin23/ScreenCompanion). Publishing uses the existing GitHub Pages workflow in `.github/workflows/pages.yml`, which verifies both languages before deployment when `main` is updated.

## Update, 28 December 2026

This update replaces some choices described above. The sections above remain as the record of the first upgrade.

- **Real screens.** The three feature previews and the Setup tile now show the released app (v0.5.0-beta.23) with example content. This closes limitation 3 in the critique. The earlier mock-up showed 90% transparency and size 18 text; the app's defaults are 10% and 11 points.
- **Downloads.** The closing chapter uses the same two columns as the other sections, which closes limitation 1. Each edition shows its release date and download size, and says whether it is the previous C# app or the rebuilt one. Fedora has copyable commands to verify and install the RPM. The Windows beta links to its checksums.
- **Tablet feature rows.** Text sits together at the top of each row beside a wider screenshot, which closes limitation 2.
- **Text size.** Type is set in `rem`, so it follows the visitor's browser setting. At 200% text size there is no sideways scrolling from 390px up.
- **Accessibility.** Example text in another language carries a `lang` attribute, the language links' accessible names include their visible EN and RU labels, and the demo announces its question together with the answer.
- **Sharing and search.** Each language has a 1200 × 630 link-preview image. The pages include `SoftwareApplication` structured data and preload the fonts they use.

Checks in Chromium covered both languages at 1440, 1024, 768, 390 and 320px, keyboard focus at every stop, JavaScript disabled, 200% text size, and an axe-core audit with no violations. Safari, Firefox, physical devices and screen readers were not tested.

## Update, 2 January 2027

This update replaces the cyan, blush and yellow chapters, Manrope and the earlier logo. The sections above remain as the record of the earlier versions.

- **One idea.** The SC mark is one С, cut at the middle, with its lower half moved to the side. The page repeats that shape: questions sit in a blue slab on the left, answers in an ink slab moved to the right. The gap between the slabs is half the step, as in the mark.
- **Color and type.** Ink, paper and the app's own blue are the only colors, with one gray for quiet tiles. Onest replaces Manrope because its Cyrillic and Latin share one design.
- **Headings.** The second line of every section heading moves to the side. Both languages use the same pattern.
- **Motion.** The answer slab starts under the question and moves to its place once. The header mark closes into one С on hover. Visitors who ask for reduced motion, and keyboard users, see the finished state.
- **Demo.** Both slabs keep one height for all three examples, so the page no longer moves when the example changes. The caption no longer names the type of example.
- **Enlarged text.** Breakpoints are in `em`, so larger browser text switches to the narrower layout. At 150% and 200% text size there is no sideways scrolling from 360px up.
- **App pictures.** The Settings and Setup pictures end below the window header, because v0.5.0-beta.23 still shows the earlier icon. Replace them when a release has the new one.

Checks in Chromium covered both languages and the 404 page at 1440, 1280, 1024, 768, 390 and 320px: sideways overflow, slab height for every example, page errors and an axe-core audit with no violations. Separate checks covered the phone menu, keyboard focus, JavaScript disabled, reduced motion and 150% and 200% text size. Safari, Firefox, physical devices and screen readers were not tested.
