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
- Adding a tool: create a component in `src/components/`, add a page under `src/pages/tools/` and `src/pages/en/tools/`, and list it in `src/components/ToolsIndex.astro`.

## Commands

```sh
pnpm install
pnpm dev       # local dev server
pnpm build     # type check, then build into docs/
pnpm preview   # serve the built docs/ folder
```

Commit the rebuilt `docs/` folder for the change to go live. `public/.nojekyll` keeps GitHub Pages from skipping the `_astro/` asset folder.
