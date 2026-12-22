# okskmk2.github.io

Personal profile site and a set of browser tools, built with [Astro](https://astro.build) as a static site and served by GitHub Pages from the `docs/` folder on `master`.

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
pnpm build     # type check, then build into docs/
pnpm preview   # serve the built docs/ folder
```

## Deploying

GitHub Pages currently serves the committed `docs/` folder, so commit the rebuilt folder for a change to go live.

`.github/workflows/deploy.yml` can build and deploy on every push to `master` instead. To switch, set **Settings > Pages > Source** to **GitHub Actions**. After the first successful deploy, `docs/` can be removed from git and added to `.gitignore`.

`public/.nojekyll` keeps GitHub Pages from skipping the `_astro/` asset folder.
