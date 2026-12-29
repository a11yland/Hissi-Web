# Hissi-Web

Landing page for the Hissi app (iOS + Android) at [hissi.app](https://hissi.app): the elevator ride from the design template, ported to [Astro](https://astro.build) as a static site in German and English, plus privacy policy, legal notice and support pages.

## Build

```bash
npm ci
npm run check     # astro check: types; the EN strings are typed against DE, so a missing key fails here
npm run build     # → dist/
npm run axe       # axe-core over dist/: every page, light and dark, 1280 and 320 px (once: npx playwright install chromium)
npm run preview   # http://localhost:4321
```

Node ≥ 22.12 (`.nvmrc`). No linter; `astro check` and `npm run axe` are the gates (`.github/workflows/ci.yml`, on pull requests and `main`): axe fails on level A, AA and AAA violations and prints best-practice violations as warnings. `node scripts/readability.mjs` measures the reading level of the built pages (WCAG 3.1.5); the accessibility decisions are in `docs/accessibility.md`.

## Layout

- `src/i18n/` — every string of the site. `de.ts` is the source (the template copy, verbatim), `en.ts` is typed as `typeof de`, `routes.ts` is the route table (translated slugs: `/datenschutz/` ↔ `/en/privacy/`, `/impressum/` ↔ `/en/legal-notice/`) that feeds links, the language switch, hreflang and the sitemap.
- `src/config.ts` — release toggles. Set `appStoreURL` / `playStoreURL` for the official badge (SVGs go to `public/badges/android-<locale>.svg` and `public/badges/ios-<locale>-<black|white>.svg`, white for light mode, black for dark mode), `appStoreID` for the Smart App Banner. Nothing set → "soon" box plus a mail line.
- `src/styles/` — `tokens.css` is the template's token block (system font stacks instead of the web fonts; the light-mode unknown mark was darkened from `#D97706` to `#8A4B08`, 2.9:1 → 6.2:1 on cream), `base.css` / `site.css` the rest of the template CSS, kept global because rules cross component boundaries.
- `src/components/` — one component per floor (`floors/`), the hero's `Lift` with its script (door starts open, so the page works without JS), `Lockup` (inline SVG, `currentColor` + `var(--ping)`), `StoreButtons`, `Screens`.
- `src/content/legal/` — privacy policy, legal notice and accessibility statement as Markdown per language (`src/content.config.ts`). The statement mirrors the Known barriers of `ACCESSIBILITY.md`. The privacy policy here is the canonical one; the app repos should link to it.
- `src/content/news/` — changelog of both apps: one Markdown file per release and language, same file name in `de/` and `en/` (`releases` lists platform + version). Rendered newest first at `/news/` ↔ `/en/news/`; the latest entry is teased in the hero (`NewsTeaser`). A release is one new file per language.
- `src/pages/` — fourteen pages, explicit per locale, plus one bilingual `404.astro` (the CDN serves a single 404 page).

Typography uses system font stacks (the template's fallback stacks); no web fonts are loaded.

## Assets

Brand SVGs and screenshots are snapshots copied from the sibling repos:

```bash
npm run assets             # scripts/import-assets.sh — IOS_REPO, ANDROID_REPO, ART_REPO overridable
node scripts/make-og.mjs   # public/og-<locale>.png (1200×630, from src/assets/brand/feature-graphic-<locale>.png) and apple-touch-icon.png
```

Re-run when a motif changes. `strip-c2pa.mjs` removes the C2PA metadata block from the SVGs.

## Deploy

Push to `main` runs `.github/workflows/deploy.yml`: check, build, then `scripts/deploy-bunny.mjs` uploads `dist/` to the bunny.net Storage Zone (checksum-skip, assets before HTML, stale files deleted) and purges the Pull Zone. Secrets: `BUNNY_STORAGE_ZONE`, `BUNNY_STORAGE_PASSWORD`, `BUNNY_STORAGE_ENDPOINT`, `BUNNY_API_KEY`, `BUNNY_PULLZONE_ID`. The upload step is skipped while the secrets are missing.

**Base path:** a build with `ASTRO_SITE`, `ASTRO_BASE` and `SITE_NOINDEX=true` serves the site under a sub-path with `noindex` on every page and a `robots.txt` (`src/pages/robots.txt.ts`) that disallows all crawlers, while canonical and hreflang keep pointing at hissi.app. Internal links go through `href()` in `src/i18n/index.ts`, which prepends the base; Markdown links are relative for the same reason. No workflow uses this today: the GitHub Pages preview was removed on 26 December 2026.

Pull zone configuration (manual, once): hostnames `hissi.app` + `www.hissi.app` with SSL, Force SSL; HTML gets a short browser cache (currently `max-age=180`, from the pull zone settings); storage zone 404 page `/404.html` with "Rewrite 404 to 200" **off**. There is no language detection: `/` is always German, the header switch leads to `/en/`. Do not add an `Accept-Language` redirect on `/`: the switch links German to `/`, so visitors with an English browser could never reach the German page (and WCAG 3.2.5 asks for changes on request only). `hreflang` and `x-default` already send search users to the right language.

Edge rules, in this order:

1. **www → apex:** Request URL `*://www.hissi.app/*` or `*://hissi-app.b-cdn.net/*` → 301 to `https://hissi.app%{Url.Path}` (keeps the query string).
2. **index.html → directory:** Request URL `*://hissi.app/*index.html*` → 301 to `https://hissi.app%{Url.Directory}`.
3. **_astro immutable:** Request URL `*://hissi.app/_astro/*` → response header `Cache-Control: public, max-age=31536000, immutable`.
4. **Apple App Store:** Request URL `*/app`, `*/app/`, `*/app?*=*` or `*/app/?*` **and** User-Agent `*iPhone*`, `*iPad*`, `*iPod*` or `*Macintosh*` → 302 to the App Store.
5. **Google Play Store:** same URLs **and** User-Agent `*Android*` → 302 to Google Play.
6. **Strip marketing parameters:** Query String `*utm_*`, `*from=*`, `*fbclid=*`, `*gclid=*` or `*msclkid=*` → 301 to `https://hissi.app%{Url.Directory}`. Bunny allows at most 5 values per trigger. Do not use `%{Url.Path}` here: it keeps the query string, so the rule redirects to itself.
7. **/app fallback:** same URLs, including `*/app`, **and** none of the mobile/Mac User-Agents above → 301 to `https://hissi.app/`.

Never use `*/app?*` in rules 4, 5 and 7: `?` is a wildcard at Bunny, not a literal question mark, so that value also matched `/.well-known/apple-app-site-association` and `/apple-touch-icon.png` and redirected them (found 29 December 2026).

`hissi.app/app` is the share link for the app: it sends each device to its store and everything else to the landing page.

**App Clip (from app version 1.8.0):** on an iPhone or iPad, scanning the QR code for `hissi.app/app` opens the App Clip, or the station search if Hissi is installed. iOS decides that from `public/.well-known/apple-app-site-association` before it loads the page, so the edge rules remain the fallback for everything that cannot open the clip. The file names the app ids (team id + bundle id) and must be served at `https://hissi.app/.well-known/apple-app-site-association` with status 200 and no redirect: no edge rule may match `/.well-known/`. Check it after every change to the rules: `curl -sI https://hissi.app/.well-known/apple-app-site-association`. Apple fetches it through its own CDN, which can take 24 hours to notice a change; `https://app-site-association.cdn-apple.com/a/v1/hissi.app` shows what Apple has.

**Android App Link (from app version 1.8.0):** with Hissi installed, `hissi.app/app` opens the station search in the app instead of rule 5's redirect to Google Play. Android checks this at installation against `public/.well-known/assetlinks.json`, which must be served with status 200, content type `application/json` and no redirect. It lists the SHA-256 fingerprints of the certificates the app may be signed with: the app signing keys (what Google Play installs: the classical and the post-quantum key in use, and the previous key, which older devices still get; Play Console → Protected with Play → Play Store protection → Manage Play App Signing) and the upload key (the APK on the GitHub releases). Check: `curl -sI https://hissi.app/.well-known/assetlinks.json`; on a phone: `adb shell pm get-app-links com.a11yland.Hissi` must say `verified`.

DNS at INWX: apex `ALIAS` and `www` `CNAME`, both to `hissi-app.b-cdn.net` (no DNSSEC — INWX does not support it together with ALIAS; Bunny's CNAME check stays red for the apex, which is fine as long as `dig hissi.app` returns a Bunny IP). Pages are built as `directory/index.html` with trailing slashes; verify on the first deploy that `/datenschutz/` resolves.
