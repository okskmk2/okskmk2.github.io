# okskmk2.github.io

Personal profile site and a set of browser tools, built with [Astro](https://astro.build) as a static site and served by GitHub Pages.

## Pages

| Path | Korean (default) | English |
| --- | --- | --- |
| Profile | `/` | `/en/` |
| Useful tools | `/tools/` | `/en/tools/` |
| Image converter | `/tools/image-converter/` | `/en/tools/image-converter/` |

Old hash links (`/#/Profile`, `/#/ImageConvert`) are redirected to the new pages.

## Editing content

- Profile entries (both languages): `src/data/profile.ts`
- UI strings for both languages: `src/i18n/ui.ts`
- Icons (inline SVG): `src/components/icons.ts`
- Link preview images: `public/og-ko.png`, `public/og-en.png` (1200x630)
- Adding a tool: create a component in `src/components/`, add a page under `src/pages/tools/` and `src/pages/en/tools/`, and list it in `src/components/ToolsIndex.astro`.

## Commands

```sh
pnpm install
pnpm dev       # local dev server
pnpm build     # type check, then build into dist/
pnpm preview   # serve the built dist/ folder
```

## Deploying

Push to `master`. GitHub Actions (`.github/workflows/deploy.yml`) builds the site and deploys it to GitHub Pages; if the build fails, the live site stays as it was.
