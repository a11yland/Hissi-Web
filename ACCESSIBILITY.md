# Accessibility

Hissi shows whether the elevators at stations in Berlin and Brandenburg (VBB, including BVG) and at Deutsche Bahn stations across Germany are working. It is built for people who cannot take the stairs: wheelchair users, parents with strollers, people with luggage. This repository is the website [hissi.app](https://hissi.app) (German and English). Accessibility is the core of the product, not an add-on.

Decision records for individual success criteria live in [`docs/accessibility.md`](docs/accessibility.md). This file is the overview: what we aim for, where we fall short, and how to report a problem.

## Accessibility priorities

**Target state** (shared by all Hissi products, see the [central accessibility policy](https://github.com/a11yland/Hissi/blob/main/policies/accessibility.md)): WCAG 2.2 Level AA is the required minimum for every change. Level AAA is a bonus goal: meet AAA success criteria wherever feasible (for example enhanced contrast of 7:1 for text, 1.4.6; target size of at least 44 by 44 CSS pixels, 2.5.5; no timing, 2.2.3; visible focus not obscured at all, 2.4.12), but missing AAA alone does not block a release. Conformance has not been formally audited yet; the Known barriers section lists where the project falls short of this target. In October 2026 the maintainers ran an automated audit (axe-core 4.13 with the WCAG 2.0/2.1/2.2 A, AA and AAA rules plus best practices, over all pages, light and dark, at 1280 and 320 CSS pixels, with text-spacing and 200 % zoom checks and a contrast calculation over the colour tokens), which reported no violations; it is a self-run check, not a formal third-party audit. Since 26 December 2026 the axe part runs in CI over every page (`npm run axe`, see below); the run on that day (axe-core 4.14, 15 pages) reported no violations.

What the site already does:

- **Language.** Every page sets `lang` to its locale (`src/layouts/Base.astro`). Mixed-language content is marked: the Finnish words on floor 4 carry `lang="fi"`, the English half of the bilingual 404 page carries `lang="en"`, and the language switch carries `lang` and `hreflang` of its target (`src/components/LangSwitch.astro`). The switch returns to the same page in the other language; translated slugs come from one route table (`src/i18n/routes.ts`).
- **Structure.** Landmarks (`header`, `main`, `nav` with labels, `footer`), one `h1` per page, sections labelled by their headings, lists for lists. The current page is marked with `aria-current` in the footer navigation.
- **Skip link.** "Zum Inhalt springen" / "Skip to content" is the first focus stop and moves focus to `main` (`src/layouts/Base.astro`, `src/styles/base.css`).
- **Focus.** A 3 px outline with offset on `:focus-visible`, using a token that switches with the colour scheme and to the light foreground on the purple floors (`src/styles/base.css`, `src/styles/site.css`).
- **Colour and contrast.** All colours are tokens in `src/styles/tokens.css`, with a light and a dark palette that follow `prefers-color-scheme`. The "unknown" colour was darkened for contrast (2.9:1 to 6.2:1 on cream). Status is never conveyed by colour alone: each status has its own shape (circle with check, square with question mark, cross) and is always accompanied by a word (`src/components/StatusSprite.astro`, `src/components/Shape.astro`).
- **Target size.** Links and buttons outside running text have a minimum height of 2.75 rem (44 CSS pixels): header pills, footer links, support and legal links, the lift buttons.
- **Motion.** `prefers-reduced-motion: reduce` removes the door transition, the "Ding!" animation, smooth scrolling and the tilted cards; the lift then changes its example without delay. The header ping animation is finite (two runs). The lift chime is off by default when reduced motion is requested and has a toggle that exposes its state with `aria-pressed` and remembers the choice (`src/components/Lift.astro`).
- **Forced colours.** A `forced-colors: active` block keeps status shapes, door leaves and chips visible with system colours (`src/styles/site.css`). Checked in Chrome's emulation only, see Known barriers.
- **Without JavaScript.** All content is static HTML. The hero lift starts with its door open and its first example readable; its buttons only appear once the script runs (`hidden` until then).
- **Live region.** Each lift ride is announced once through a polite live region; nothing is announced while the doors are closed.
- **Images.** Decorative SVGs are `aria-hidden` and not focusable. App screenshots have descriptive `alt` text, and their list is labelled as showing the German interface. Store badges have text alternatives.
- **Plain language.** Short sentences; the Apple terms "complications" and "Live Activity" are explained inline (3.1.3). `scripts/readability.mjs` measures the reading level of the built pages (3.1.5); all pages were below grade 9 at the last measurement.
- **Automated checks in the repository.** `npm run axe` (`scripts/axe.mjs`, `@axe-core/playwright`) runs axe-core over every built page, light and dark, at 1280 and 320 CSS pixels, with reduced motion. Level A, AA and AAA violations fail the run, so the automatable AAA rules (for example enhanced contrast, 1.4.6) are a gate although AAA as a whole stays a bonus goal; best-practice violations are printed as warnings. `.github/workflows/ci.yml` runs it with `astro check` and the build on every pull request and on `main`. It does not block the deployment (`deploy.yml`), and the readability script is not part of CI.

## Supported environments

- **Browsers:** current versions of Chrome, Edge, Firefox and Safari on desktop and mobile. The site uses modern CSS (`:focus-visible`, `color-mix()`, `text-wrap: balance`) and has no formal support matrix.
- **Viewport and zoom:** from 320 CSS pixels wide, up to 200 % zoom without horizontal scrolling, and user text-spacing overrides (1.4.12) without clipping.
- **User preferences honoured:** light and dark colour scheme, reduced motion, forced colours (Windows High Contrast).
- **Input:** keyboard, touch, mouse.
- **Assistive technology:** the target is VoiceOver with Safari (macOS and iOS) and NVDA with Firefox (Windows). Neither combination has been tested yet, see Known barriers.

What has actually been verified: automated checks (October 2026, all pages again on 26 December 2026), a scripted keyboard walk in Chrome, forced colours in Chrome's emulation, and the no-JavaScript state (all October 2026).

## Known barriers

All open items are tracked as [issues with the `a11y` label](https://github.com/a11yland/Hissi-Web/issues?q=is%3Aissue+is%3Aopen+label%3Aa11y).

Open items left over from the first audit (closed issue [#1](https://github.com/a11yland/Hissi-Web/issues/1), continued in [#6](https://github.com/a11yland/Hissi-Web/issues/6)):

- **No screen-reader pass yet.** VoiceOver with Safari and NVDA with Firefox have not been run over the site. Most important is the hero lift: the "doors open" announcement must fire once per ride, the sound toggle must read as a toggle with its state, and nothing from the lift must leak while the doors are closed (4.1.2, 4.1.3).
- **Forced colours not checked on real hardware.** Only Chrome's emulation was used; Windows High Contrast with real light and dark themes is unchecked (1.4.11, 1.4.1).
- **Keyboard walk only scripted in Chrome.** No manual keyboard-only walk in Firefox or Safari yet (2.1.1, 2.4.3, 2.4.7).

Other known gaps:

- **Manual checks predate later changes.** The header was regrouped and the store badges and support page changed on 29 October 2026; the Android known-issue page (`/support/android/`, 6 December 2026), the accessibility statement and the "Website" card on the support page (26 December 2026, [#9](https://github.com/a11yland/Hissi-Web/issues/9)) are newer still. All of them pass the axe run, but the text-spacing, 200 % zoom, keyboard and forced-colours checks have not been repeated for them.
- **Legal notice above the reading-level bar.** The German legal notice measures grade 9.1 (bar: 9, AAA) since the footer gained the link to the statement and lost its short "Dach" tag line on 26 December 2026; `node scripts/readability.mjs` exits with an error for it (3.1.5).
- **1.4.8 paragraph spacing (AAA), deliberately not applied.** The legal pages use 1 em paragraph spacing instead of 1.5 times the line spacing; users can override it with text-spacing tools. Reasoning in `docs/accessibility.md`.

## Contributor expectations

- Every change must meet WCAG 2.2 AA. Aim for AAA where feasible and say in the pull request where it is not met.
- Keep the site usable without JavaScript. Controls that only work with JavaScript start `hidden` and are revealed by the script.
- Never convey status by colour alone: shape plus word, as in the apps.
- Use the colour tokens in `src/styles/tokens.css` and check contrast in both light and dark mode, including the purple and soft-purple floors. Add `forced-colors` and `prefers-reduced-motion` handling for anything new that moves or relies on colour.
- Interactive targets are at least 24 CSS pixels (AA floor); the goal is 44 (2.5.5, AAA). Every target outside running text meets the goal today (`min-height: 2.75rem`): keep it.
- Put all text in `src/i18n/de.ts` and `src/i18n/en.ts`; mark foreign-language passages with `lang`. Keep sentences short and run `node scripts/readability.mjs` after `npm run build` when copy changes.
- Decorative SVGs get `aria-hidden="true"` and `focusable="false"`; meaningful images get an `alt` text in the page language.
- Before opening a pull request: run `npm run check` and `npm run build`, walk the changed pages with the keyboard, check 320 CSS pixels and 200 % zoom, and run `npm run axe` (after `npm run build`; once: `npx playwright install chromium`).
- Update the Known barriers section when you fix a barrier or find a new one, and record AAA judgment calls in `docs/accessibility.md`.

## Reporting process

**Every accessibility issue must have the `a11y` label** so it can be found and triaged.

- **With a GitHub account:** open an issue at <https://github.com/a11yland/Hissi-Web/issues> (`contact.issuesWeb` in `src/config.ts`) and add the `a11y` label (maintainers add it if you cannot). Problems inside the apps belong in the central app tracker, <https://github.com/a11yland/Hissi/issues> (label `a11y`, plus `iOS` or `Android` when only one app is affected); the support page links it.
- **Without a GitHub account:** use the e-mail address in the accessibility statement, [hissi.app/barrierefreiheit](https://hissi.app/barrierefreiheit/) (English: [hissi.app/en/accessibility](https://hissi.app/en/accessibility/)), or on the support page. A maintainer turns the message into an issue with the `a11y` label.

The statement on the site (`src/content/legal/{de,en}/`) repeats the target, the state of testing and the known barriers for visitors, and is linked in the footer of every page and on the support page (3.2.6). Change it together with the Known barriers section and set its `updated` date.

Helpful details: the page address, what you tried to do, what happened, your device, browser and assistive technology (with versions, if you know them). A screenshot or recording helps but is not required.

Issues that block a task (for example content that cannot be reached with a keyboard or a screen reader) are treated as bugs and take priority over new features.

## Ownership

The a11yland maintainers (Kobe) own accessibility for this website: they triage issues with the `a11y` label, decide AAA judgment calls and keep this file current. Contributors are responsible for the accessibility of their own changes.

## Maintenance

- Review this file with every change that touches the UI, and at least when a new page or feature ships (for example the planned outage and review pages, #3, #4, #5).
- The axe run covers all pages on every pull request. Repeat the manual checks (keyboard, 200 % zoom, text spacing, forced colours) after UI changes, and record the date here.
- Move items out of Known barriers only when they are verified, and link the issue or commit that closed them.
- Last reviewed: December 2026.
