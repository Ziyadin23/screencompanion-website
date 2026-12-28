# ScreenCompanion website

A static English/Russian landing website for [ScreenCompanion](https://github.com/Ziyadin23/ScreenCompanion). Built with Astro, TypeScript, custom CSS, and self-hosted Manrope. Large cyan, blush, yellow, and ink color fields carry the product story, with a working shortcut demonstration and screenshots of the real app.

## Local development

Use **Node.js 22.22 or later** and npm. If you use nvm, run `nvm use` first.

```sh
npm ci
npm run dev
```

Open **http://localhost:4321/** for English or **http://localhost:4321/ru/** for Russian. Add `-- --port 3000` to choose a different port. The server listens on this computer only. To test from a phone on a network you trust, add `-- --host`.

## Build and verify

```sh
npm run verify
npm run preview
```

`verify` checks Astro/TypeScript, builds both pages and the 404 page into `dist/`, and runs the generated-site tests. The tests check localized metadata and navigation, internal anchors and assets, download consistency, screenshots, sharing images, accessible names, and the mobile menu's close behavior. They use a DOM implementation, not a visual browser renderer.

When reviewing visually, check English and Russian at 1440px, 1024px, 768px, 390px, and 320px widths. Check long Russian headings, keyboard focus, mobile menu navigation and Escape, native FAQ disclosure controls, and reduced-motion behavior.

## Content and releases

- `src/i18n/content.ts` contains matching, typed English and Russian copy. `/` serves English and `/ru/` serves Russian. Language selection uses ordinary links and works without JavaScript.
- `src/data/product.ts` contains the release versions, dates, download sizes, asset links, documentation and provider names. The [published releases](https://github.com/Ziyadin23/ScreenCompanion/releases) were checked on 2026-12-28; no newer release has been published since 2026-11-29. The unpublished local candidate (0.5.0-beta.25) is intentionally not offered.
  - **Windows stable v0.4.14** offers a portable EXE and ZIP.
  - **Windows beta v0.5.0-beta.16** targets Windows 11 x64 and offers a per-user installer, standalone EXE and portable ZIP.
  - **Fedora beta v0.5.0-beta.23** offers an x86-64 RPM for Fedora 44 on KDE Plasma or Hyprland with Wayland, along with checksums and the Fedora setup guide.
  - Community links (Discussions, contributing guide, MIT license) also live in `product.ts`.
- `src/styles/global.css` defines the visual tokens, responsive layout, focus states, and reduced-motion support.
- `src/components/ProductDemo.astro` and `src/data/demo.ts` provide three localized, deterministic examples. The preview button, Enter, and Ctrl + Alt + Space while focused in the preview cycle the examples. It makes no API calls and works with a static first example when JavaScript is disabled.
- `src/components/AppScreen.astro` shows screenshots of the released app from `src/assets/app/`. They come from the `fedora-v0.5.0-beta.23` tag of the application repository, built with its offline browser preview (`desktop/vite.preview.config.ts`) and captured at 2.5× scale. The interface is unmodified. The questions and answers in it are example content, and no provider was contacted. Settings and Setup are the same in both languages because the app's interface is English. Capture them again when a new release changes the interface.
- `docs/social-card.html` is the source of the link-preview images `public/social-en.png` and `public/social-ru.png`. Its header comment explains how to capture them.
- `src/pages/404.astro` is the bilingual page GitHub Pages shows for unknown addresses.

The website does not collect API keys, capture screens, make AI requests, or store visitor data. The FAQ explains the desktop application's provider and data-processing requirements.

The header/footer logo, browser icon, 180px touch icon and 512px structured-data image use the approved SC artwork from the application repository's `assets/brand/sc-icon.png` (master SHA-256 `014622a39d81ee6466668a4a5e5d7432e1ec7047b90bd22ca5ff88f4d0695ebf`). The `public/sc-icon-*` PNGs and `public/sc-icon.ico` are size exports of that artwork. The `.ico` holds the 16, 32 and 48px sizes. Both languages use the configured deployment base path for these assets. Update the exports together when the approved master changes.

## Hosting

The website is hosted on GitHub Pages:

- English: https://ziyadin23.github.io/screencompanion-website/
- Russian: https://ziyadin23.github.io/screencompanion-website/ru/
- Website source: https://github.com/Ziyadin23/screencompanion-website

Pushing to `main` runs `.github/workflows/pages.yml`. The workflow installs dependencies, checks types, builds and tests both languages with the GitHub Pages base path, and publishes `dist/` after all checks pass. It can also be run manually from the repository's Actions tab. The desktop application's repository and releases remain separate.

A running application server is not needed. To use another static host, upload the contents of `dist/` after building with that host's URL and base path.

For a production domain or a project subdirectory, set these build-time environment variables:

```sh
SITE_URL=https://example.com BASE_PATH=/ScreenCompanion/ npm run build
BASE_PATH=/ScreenCompanion/ npm test
BASE_PATH=/ScreenCompanion/ npm run preview
```

`SITE_URL` is optional and enables canonical and alternate-language metadata. `BASE_PATH` defaults to `/` and is included in language links, the favicon, and generated assets. The GitHub Actions workflow reads both values from GitHub Pages settings automatically. Preview using the same base path as the build, then visit `http://localhost:4321/ScreenCompanion/`. When using another provider's project settings, set the variables there rather than in your shell. Local development continues to use `/` by default.

Manrope is distributed under the SIL Open Font License. The copyright notice and license are included in `public/manrope-license.txt` and in the static build.

The GitHub mark comes from Primer Octicons, distributed under the MIT License. Its license is included in `public/octicons-license.txt` and in the static build.
