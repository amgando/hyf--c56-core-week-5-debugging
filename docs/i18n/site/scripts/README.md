# Scripts

The two scripts of the [translation site](../README.md).

| Script | What it does |
|---|---|
| [sync.mjs](sync.mjs) | Copies the repo's Markdown pages into `src/content/docs/`. The first heading of a page becomes its title, `README.md` becomes the page of its folder, and links between pages become site addresses. Links to code files go to GitHub. |
| [site.mjs](site.mjs) | What `npm run site` runs. Installs the site's packages the first time, builds the site without a log, serves it, and prints the address. |
