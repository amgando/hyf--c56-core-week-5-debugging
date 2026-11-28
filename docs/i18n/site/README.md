# The translation site

A website made with [Starlight](https://starlight.astro.build/), a documentation theme for [Astro](https://astro.build/). It shows the main page and the five docs pages in English and in every translation, with search. Pages that are not translated, task 3 and the bug zoo, show in English with a notice.

The site has no pages of its own. Before each build, `scripts/sync.mjs` copies the Markdown files of the repo into `src/content/docs/`, where Starlight reads them. That folder and the built site in `dist/` are made on your machine. They are not in the repo.

The site has its own `package.json`, so the repo's `npm install` does not download the site's packages. `npm run site` installs them the first time.

| File or folder | What it is |
|---|---|
| [astro.config.mjs](astro.config.mjs) | The site's settings: languages, sidebar, fonts and plugins. |
| [scripts/](scripts/README.md) | The script that copies the pages, and the script behind `npm run site`. |
| [src/](src/README.md) | The content settings and the style sheet. |
| [package.json](package.json) | The site's packages and its own commands. |
| [package-lock.json](package-lock.json) | The exact versions of those packages. |
| [tsconfig.json](tsconfig.json) | TypeScript settings for `src/content.config.ts`, from Astro's strict preset. |

## Run

From the root of the repo:

| Command | What it does |
|---|---|
| `npm run site` | Builds the site and serves it, with search. Prints the address to open. |
| `npm run site:dev` | Serves the site and reloads it on every edit. No search. |
| `npm run site:build` | Builds the site with the full log, and checks every link. |
| `npm run site:preview` | Serves the last build. |
