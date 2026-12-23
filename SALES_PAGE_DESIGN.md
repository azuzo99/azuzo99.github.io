# Sales page redesign - design and handoff

Handoff for turning azuzo99.github.io from a one-page portfolio into three things at once:
a portfolio, a business card and a sales landing page for three services.

This document is self-contained. Read it top to bottom before touching code.

| | |
|---|---|
| Branch | `sales-redesign` (draft PR #2) |
| Design | Claude Design canvas "Adam Zuzo - strona sprzedażowa (redesign)", private to the owner: https://claude.ai/artifact/KzSnHu8o6bGWPqdxSXrUjV |
| Design source in this repo | `docs/sales-redesign/*.dc.html` (reference only, see section 3) |
| Status | Designed and approved for handoff. **Nothing is implemented yet** except the items in section 2. |

## 1. Decisions already made by the owner

These were asked and answered. Do not reopen them.

| Question | Decision |
|---|---|
| Scope | New home page layout **plus three service pages**, in the current visual style (same tokens, fonts, components). Not a visual restyle. |
| Languages | **Polish and English.** English stays at the root, Polish lives under `/pl`. |
| Prices | **No prices.** Process, scope and end date stand in for a price list. |
| Delivery | **Branch and pull request.** Never push to `main`: a push to `main` publishes the site. |

Content rules that follow from the sales tooling used for this redesign:

- **No invented numbers, testimonials, client names or prices.** Every claim must restate
  something that already exists in `src/data/*.ts`.
- **Testimonials:** there are none. Do not add a section, a placeholder or a slot for them.
- **English copy is owned by `src/data/*.ts`.** Polish copy is a translation of it, never a
  second source of facts.

## 2. What is on the branch right now

1. `.github/workflows/ci.yml` - builds every pull request (`npm ci`, `npm run build`, which
   includes `astro check`) and uploads `dist/` as an artifact. The deploy workflow only runs on
   `main`, so this is the only pre-merge check.
2. **Draft content modules, not imported by anything.** They type-check and do not change the
   built site:

   | File | Contents |
   |---|---|
   | `src/data/routes.ts` | `Lang`, `ServiceSlug`, `langOf(url)`, `barePath`, `localized`, `homePath`, `servicePath`, `isHome` |
   | `src/data/home.ts` | EN: page meta, `facts` (proof strip), `workCta`, `processSection`, `faqSection` |
   | `src/data/landing.ts` | EN: per-service `pains`, `proofHeading`, extra `faq`, meta; `landingUi`, `landingLabels`, `landingChapters()` |
   | `src/data/pl/site.ts` | PL: role, chapter labels, nav labels, UI strings, voice agent label |
   | `src/data/pl/hero.ts` | PL: headline, pills, intro, segment links |
   | `src/data/pl/offers.ts` | PL: all three offers and the section labels |
   | `src/data/pl/home.ts` | PL counterpart of `home.ts` |
   | `src/data/pl/landing.ts` | PL counterpart of `landing.ts` |

3. `docs/sales-redesign/` - the three design artboards as source files.
4. This document.

No existing file was modified. `main` was being edited by another session during this work
(the daily volume changed from ~50 TB to "~1.5 TB of raw logs", and a voice agent launcher was
added), so **rebase on `main` before starting** and expect `src/data/*.ts` to keep moving.

## 3. The design

Three artboards. Open the canvas link above, or read the source files:

| Artboard | File | Shows |
|---|---|---|
| Home, desktop, EN | `docs/sales-redesign/home-en.dc.html` | The whole home page in its new order |
| Service page, desktop, PL | `docs/sales-redesign/service-pl.dc.html` | One template for all three services. Its script holds the PL copy for `apps`, `consulting` and `training` (a "Tweaks" switch on the canvas) |
| Home, phone, PL | `docs/sales-redesign/home-mobile-pl.dc.html` | Header, hero, proof strip and the offers accordion at 390 px |

The `.dc.html` files are Claude Design components: they load a runtime (`support.js`) and
uploaded images (`/_blob/...`) that do not exist in this repo, so they do not render when opened
directly. Use them as a **spec**: the markup order, the inline styles and the copy are exact.

What the design deliberately simplifies, because those parts do not change:

- About, Community and Tech stack are drawn as compact blocks. Keep the real components.
- The Fandom data-flow diagram is drawn as six chips. Keep the real animated diagram.
- Logos in the proof strip are drawn as text chips. Keep the real logo tiles from `Trusted.astro`.
- The "Talk to my AI" voice agent launcher (added on `main` after the design) is not drawn.
  It lives in `Base.astro`, so it must appear on every page, service pages included.

## 4. Why: what blocks sales today

1. **Three entry points, one target.** The hero's "Which one are you?" links all go to
   `#services` and do not open the matching offer. No service has a URL of its own to put in
   a post, a campaign or a QR code.
2. **Proof comes last.** The logo strip sits just above the contact section, while the strip
   directly under the hero lists technologies, which speaks to engineers, not buyers.
3. **The portfolio does not sell.** Work cards say what was built but never lead anywhere.
4. **Long stretch without a call to action.** Five sections separate the hero from contact,
   with no FAQ.
5. **English only**, although the small-business segment is largely Polish.

## 5. Information architecture

### Routes

| Path | Page |
|---|---|
| `/` | Home, EN |
| `/apps/`, `/consulting/`, `/training/` | Service pages, EN |
| `/pl/` | Home, PL |
| `/pl/apps/`, `/pl/consulting/`, `/pl/training/` | Service pages, PL |

Same slugs in both languages, so the language switch is a prefix change (`routes.ts`).
Link with a trailing slash: GitHub Pages redirects `/apps` to `/apps/`.

### Home page, new section order

| # | id | Section | Change |
|---|---|---|---|
| 00 | `top` | Hero | Segment links go to service pages. Tech row removed. |
| - | `trusted` + facts | Proof strip | `Trusted` moves up from the bottom; four facts added under it. Not a chapter. |
| 01 | `services` | Offers | Three cards side by side instead of the scroll-driven slider (see 6.3). |
| 02 | `work` | Selected work | FOR chips become links. CTA band added after the cards. |
| 03 | `process` | How it works | **New.** |
| 04 | `about` | Why trust me | Unchanged, renumbered. |
| 05 | `community` | Community | Unchanged, renumbered. |
| 06 | `stack` | Tech stack | Unchanged, renumbered. |
| 07 | `faq` | Before you book | **New.** |
| 08 | `contact` | Contact | Unchanged, renumbered. |

Header pill nav on home: Services, Work, About, FAQ.

Section numbers are hard-coded in two places today: the `num: '(0N)'` field of each section's
data and the `data-chapter="0N"` attribute in each component. Both must follow the table.

### Service page chapters

`landingChapters(slug, labels)` in `landing.ts`:

| # | id | Section |
|---|---|---|
| 00 | `top` | Offer hero |
| 01 | `what` | Problems + what you get |
| 02 | `proof` (`community` on the training page) | Proof |
| 03 | `process` | How it works |
| 04 | `faq` | Before you book |
| 05 | `contact` | Contact |

Header pill nav on a service page: What you get, Proof, Process, FAQ. The logo links home.

## 6. Section specs

Tokens, fonts, radii and card styles are the existing ones (`src/styles/tokens.css`). Nothing
new is introduced. Where a section is new, it reuses the existing card (`--card` + `--border`,
radius 16), the dark card (`--ink`), the mono label (Geist Mono 12 px) and the section heading
scale used by `#work` and `#stack`.

### 6.1 Header (all pages)

- Logo tile + name + role. Role is translated.
- Pill nav: items depend on the page (section 5).
- **Language switch:** a 44 px circle showing the *other* language's code (`PL` on English
  pages, `EN` on Polish ones), linking to the same page in that language.
- CTA: `ui.bookCall`. Polish is "Umów się" - it must stay this short.
- **Width is tight.** At 390 px the bar already holds the logo, the menu button and the CTA
  with almost no room left (see the comment on `ui.bookCall`), so on phones the language switch
  goes **inside the section menu** as its last row, not in the bar. On desktop it sits next to
  the CTA. Polish nav labels are longer than English ones: if the bar overflows just above
  860 px, hide the three social icons there and show them again once there is room.
  These widths are estimates from reading the CSS, not measurements - check them in a browser.

### 6.2 Hero (home)

- Unchanged: headline, "Specialized in" pills, photo, primary CTA, intro, socials.
- **Segment links** now point to the service pages:
  `I run a small business` -> `/apps/`, `I need a consultant` -> `/consulting/`,
  `I want training or mentoring` -> `/training/`. Keep the existing Umami event names.
  In `hero.ts`, replace each item's `href: '#services'` with `slug: 'apps' | 'consulting' | 'training'`
  and build the href with `servicePath(lang, slug)`.
- **Remove the tech row** (`.techrow`, `techGroups` in `hero.ts`, the ticker block in
  `shell.ts`). The tools remain in the Tech stack section.
- Polish headline: "Dane i AI, które / się zwracają." Two lines, each short enough for the
  `text-wrap: nowrap` h1.

### 6.3 Proof strip (home, directly under the hero)

- Row 1: the existing `Trusted` component, moved. Keep `section#trusted` and its markup.
- Row 2: four fact cards from `facts` in `home.ts`. The first one reads its number from
  `fandom.metrics[0]`, so the daily volume is stated in one place.

### 6.4 Offers (home)

Three dark cards in one row (`flex: 1 1 340px`, they stack on narrow screens), each with:
FOR tag, title, one-line pitch, the three points, the "HOW IT ENDS" line, and two buttons:

- **See the full offer ->** (primary, light on dark) -> that offer's service page
- **Book a call** (secondary, outlined) -> Calendly

The process steps and the objection ("Honest answer") leave the home cards and move to the
service pages, where they are fully visible instead of hidden in a disclosure.

This replaces the scroll-driven slider (`#services { height: 240vh }`, `offers.ts`). That is the
largest behavioural change in the redesign, and the owner has seen it only as a static design.
**Confirm with the owner before deleting the slider.** The lower-risk alternative keeps the slider
and adds a "Full offer: proof, process, FAQ ->" link in each card's `.reach` row
(`offersSection.fullOffer` exists in `pl/offers.ts`; add the English key).

On phones the existing accordion stays; the open card gets the same two buttons, full width.

Each offer needs a `slug` (`apps`, `consulting`, `training`, in that order) on the `Offer` type.

### 6.5 Selected work (home)

- Cards unchanged.
- **FOR chips become links** to the matching service page: "Small businesses & solo founders"
  -> `/apps/`, "Enterprises & consulting" -> `/consulting/`. Add an arrow to the chip.
  Add an `audienceSlug` map to `work.ts` (and a Polish one keyed by the Polish labels).
- The lead's last sentence becomes "The FOR chip on each one opens the offer it belongs to."
- **CTA band after the cards** (`workCta` in `home.ts`): green (`--green`) band, heading
  "Want something like this?", one line of text, primary button to Calendly, text link to the
  intake form (render the link only when `links.intakeForm` is set).

### 6.6 How it works (home, new)

`processSection` in `home.ts`: heading + lead, four numbered cards (title + text), then a dark
bar with the "HOW IT ENDS" label and one sentence. Cards wrap (`flex: 1 1 250px`).

### 6.7 FAQ (home, new)

`faqSection` in `home.ts`: heading and lead on the left, six `<details>` on the right, the first
one open. Use native `<details>`/`<summary>` (the offers card already styles one). Minimum
summary height 44 px.

### 6.8 Service page (new, one template, six pages)

Build one `ServicePage.astro` that takes a slug; the language comes from the URL. Content:
the offer from `offers.ts` plus that slug's entry in `landing.ts`.

1. **Hero** (`#top`): back link "All services" (-> home `#services`), FOR tag, `h1` = offer
   title, pitch + bold value, primary CTA, text link to the intake form. Right: dark proof card
   listing `offer.proof` split on ` | `, with "HOW IT ENDS" + `offer.how.ends` pinned to the bottom.
2. **Problems + what you get** (`#what`): light card "SOUND FAMILIAR?" with `landing.pains`;
   dark card "What you get." with `offer.points` and a CTA button at the bottom.
3. **Proof** (`#proof`): heading = `landing.proofHeading`.
   - `apps`: MovePhysiQ with the screenshot, body and the four features.
   - `consulting`: the Fandom platform with its three metrics, then four small cards
     (Plugins Marketplace, AI Knowledge Base, the two Onwelo projects). Link "See all selected
     work" -> home `#work`. Do not duplicate the animated diagram here.
   - `training`: reuse the real `Community` component (two communities + the talk video). Its
     section id stays `community`, which is why the chapter id differs on this page.
4. **How it works** (`#process`): `offer.how.steps` as four numbered cards, then the dark bar
   with `offer.how.ends` and a button "Start with step 01" -> Calendly.
5. **FAQ** (`#faq`): `offer.objection` first, then `landing.faq`.
6. **Other ways to work together:** two cards linking to the other two service pages.
7. **Contact** (`#contact`): the existing `Contact` component, numbered `(05)`.

### 6.9 Phone

All new sections are single-column below 600 px by wrapping; no new breakpoints are needed.
Touch targets stay at 44 px or more. The header rule in 6.1 is the only phone-specific change.

## 7. English additions to existing files

The draft modules assume these. None exist yet.

| File | Add or change |
|---|---|
| `site.ts` | `chapters` and `navItems` per section 5. Widen `Chapter.id` to `string` (service pages have their own ids). `ui.navLabel: 'Main'`, `ui.skip: 'Skip to content'`, `ui.copied: 'Copied to clipboard'`, `ui.langSwitch: { code: 'PL', label: 'Polska wersja' }` |
| `hero.ts` | segments: `href` -> `slug`; delete `techGroups` and `TechGroup` |
| `offers.ts` | `slug` on `Offer` and on each offer; `offersSection.fullOffer: 'Full offer: proof, process, FAQ'` |
| `work.ts` | `audienceSlug`; `workSection.num` `(02)`; lead sentence (6.5) |
| `about.ts`, `community.ts`, `stack.ts`, `contact.ts` | `num` -> `(04)`, `(05)`, `(06)`, `(08)` |

## 8. Implementation plan

Suggested order. Each step should leave the build green.

1. **Language layer.**
   - Read the language from the URL with `langOf(Astro.url)` inside each component instead of
     threading a prop through every component.
   - Add `src/data/i18n.ts` exporting `content(lang)`: the English modules merged into one
     object, and the Polish one as `{ ...en, ...pl }`.
   - The English data objects end in `as const`, which makes their string types literal, so a
     Polish object is not assignable to `typeof en`. Either drop `as const` from the translated
     objects (keep it on `links` and `analytics`) or keep the Polish modules untyped as they are now.
   - Translate what is still missing: `about.ts`, `work.ts` (including the diagram captions),
     `community.ts`, `contact.ts`, `trusted.ts`, `stack.ts`. Follow the glossary in section 9.
2. **Scripts must not import English copy.** Three do today:
   - `shell.ts` imports `chapters` for ids and for the phone subtitle (`NN | Label`). Read them
     from the rendered menu links instead, so each page and language supplies its own list.
   - `work.ts` imports `archCaptions`, `diagram.airflowLabel*` and `workSection.toggle`. Pass
     them through `data-` attributes on the figure and the section.
   - `tail.ts` hard-codes "Copied to clipboard". Use a `data-` attribute.
3. **`Base.astro`.** `lang` on `<html>`, per-page title and description, `hreflang` alternates,
   translated skip link. The fonts import only the `latin` subset: add `latin-ext` for both
   families or Polish diacritics fall back to a system font. Preload `latin-ext` on Polish pages only.
4. **Header and Rail** take the page's chapters and nav items; add the language switch (6.1).
   `shell.ts` is imported from `Hero.astro` today, so a page without the hero has no working
   menu: import it from `Header.astro`.
5. **Home:** hero changes, proof strip, offers, work links and CTA band, process, FAQ, new order.
6. **Service pages:** template + six page files.
7. **Structured data.** The FAQ JSON-LD in `Base.astro` must mirror Q&A pairs that are actually
   rendered on that page: pass the page's list in. Emit the video JSON-LD only where the talk
   is rendered (home, training).
8. **Tests and docs** (section 10), `README.md` content table, `docs/design.md` section order.

Things that are easy to break:

- `tail.ts` detaches every `[data-only]` element outside its breakpoint. `Contact` uses these,
  so any page that renders `Contact` needs `tail.ts` (it imports it itself today - keep that).
- `global.css` gives `#about, #work, #community, #stack` a sticky pause keyed on those ids.
  Reordering is safe; renaming an id is not.
- `Base.astro` jumps to `location.hash` on load; cross-page links such as `/#work` rely on it.
- Umami events: keep existing names; new ones should follow `cta-book-<place>`.
- The voice agent launcher needs its Polish label (`pl/site.ts` has it).

## 9. Polish glossary

Keep these consistent across files.

| English | Polish |
|---|---|
| Free 45-min intro / Book a free 45-min intro | Umów darmową rozmowę (45 min); header: Umów się |
| FOR (audience chip) | DLA, followed by the genitive: "DLA Małych i jednoosobowych firm" |
| Small businesses & solo founders | Małych i jednoosobowych firm |
| Companies & data teams / Enterprises & consulting | Firm i zespołów danych |
| Teams & individuals | Zespołów i osób indywidualnych |
| HOW IT ENDS | JAK TO SIĘ KOŃCZY |
| PROOF | DOWÓD |
| Selected work | Wybrane realizacje |
| No lock-in, no retainer required | Bez uzależnienia od dostawcy, bez obowiązkowego abonamentu |
| written scope | zakres na piśmie |
| ~1.5 TB of raw logs a day | ~1,5 TB surowych logów dziennie (decimal comma) |
| Let's talk. | Pogadajmy. ("Porozmawiajmy." overflows the heading at 390 px) |
| Poznan / Warsaw | Poznań / Warszawa |

Product, company and certificate names stay in English. Address the reader as "Ty", capitalised.

The daily volume appears in prose in several Polish strings. When the English number changes,
update the Polish files in the same commit.

## 10. Verification

- **Build:** `npm ci && npm run build`. The build script runs `astro check` first, and
  `tsconfig.json` includes every file in the repo (tests too), so treat a type error anywhere
  as a failed build and a failed deploy.
- **Pull request:** the CI run uploads `dist/`; download it and serve it to review the result
  without merging.
- **Playwright** (`npm run build`, then serve `dist` and run the suite) is not run in CI.
  Expect these to need updating, not just re-running:
  - `A-shell.spec.ts`: the tech-group tests go away with the tech row; nav items change.
  - `B-offers.spec.ts`: only if the slider is replaced (6.4).
  - `E-tail.spec.ts`, `scaffold.spec.ts`: `#trusted` moves; section count and order change.
  - The test harness (`tests/harness/*-data.ts`) reads English data files by regex and by
    transpiling them with stubs. Keep key names such as `linkedin:`, `embedUrl:`, `badge:`
    literal in the English files, and keep `src/data/*.ts` free of imports the stub loader
    cannot resolve.
  - Add coverage for the service pages and for `/pl/`: one h1, the chapters present, the
    language switch pointing at the right counterpart, no horizontal scroll at 390 px.
- **Look at it** at 390, 768 and 1440 px in both languages. Polish strings are longer: check
  the header at 390 px and 860 px, the offer tab titles and the contact heading.

## 11. Open questions for the owner

1. **Slider or cards** for the offers on the home page (6.4).
2. **Polish wording**, especially the headline "Dane i AI, które się zwracają." and "Pogadajmy.".
3. **Is the intake form usable by Polish visitors?** It is linked from Polish pages as is.
4. **Custom domain** (`adam-zuzo.com`, listed in the README's open items) changes `site` in
   `astro.config.mjs` and every absolute URL; decide before or after this lands.
