// Copies the Markdown files of the repo into src/content/docs, where the site reads them.
// The repo files stay the one source. Do not edit the copies.
//
// For each page it does three things:
//   1. The first "# Heading" becomes the page title.
//   2. README.md becomes the index page of its folder.
//   3. Links between pages become site addresses. Links to code files go to GitHub.

import { existsSync, readFileSync } from "node:fs";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import GithubSlugger from "github-slugger";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const outRoot = path.resolve(import.meta.dirname, "../src/content/docs");

// Where links to code files point. Change this if the repo has a different address.
const REPO_URL = "https://github.com/amgando/hyf--c56-core-week-5-debugging";

const pages = [
  "README.md",
  "task-3/README.md",
  "bug-zoo/README.md",
  "docs/the-loop.md",
  "docs/toolbox.md",
  "docs/refactoring.md",
  "docs/frameworks.md",
  "docs/resources.md",
];

// "docs/toolbox.md" is served at "/docs/toolbox/". "task-3/README.md" is served at "/task-3/".
function addressOf(page) {
  const withoutFile = page.replace(/(^|\/)README\.md$/, "$1").replace(/\.md$/, "/");
  return "/" + withoutFile;
}

// The anchors of a page: one for each heading below the title, in order.
// The site makes them from the heading text, so a translated page has other anchors than the English page.
function anchorsOf(file) {
  const slugger = new GithubSlugger();
  const text = readFileSync(file, "utf8").replace(/^```[\s\S]*?^```/gm, "");
  return [...text.matchAll(/^#{2,6} (.+)$/gm)].map((match) =>
    slugger.slug(match[1].replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*]|<[^>]+>/g, "")),
  );
}

// A link like "toolbox.md#when-youre-stuck" names an English heading.
// On a translated page the same heading, by position, has a different anchor.
function translateAnchor(anchor, repoPath, language) {
  const translated = path.join(languagesRoot, language ?? "", repoPath);
  if (!language || !existsSync(translated)) return anchor;
  const position = anchorsOf(path.join(repoRoot, repoPath)).indexOf(anchor);
  return position === -1 ? anchor : (anchorsOf(translated)[position] ?? anchor);
}

// The repo path a link points at. A translation writes its links relative to its own folder,
// so that they also work on GitHub: a link to a translated page stays inside the language folder,
// and a link to any other file climbs out of it.
function repoPathOf(file, page, language) {
  const languageFolder = `docs/i18n/languages/${language}/`;
  const folder = language ? path.posix.join(languageFolder, path.posix.dirname(page)) : path.posix.dirname(page);
  const resolved = path.posix.normalize(path.posix.join(folder, file));
  return language && resolved.startsWith(languageFolder) ? resolved.slice(languageFolder.length) : resolved;
}

function convertLink(target, page, language) {
  if (/^([a-z]+:|#)/i.test(target)) return target;

  const [file, anchor] = target.split("#");
  const repoPath = repoPathOf(file, page, language);
  if (pages.includes(repoPath)) {
    const hash = anchor ? `#${translateAnchor(anchor, repoPath, language)}` : "";
    const prefix = language ? `/${language}` : "";
    return prefix + addressOf(repoPath) + hash;
  }

  const hash = anchor ? `#${anchor}` : "";
  const kind = path.posix.extname(repoPath) ? "blob" : "tree";
  return `${REPO_URL}/${kind}/main/${repoPath.replace(/\/$/, "")}${hash}`;
}

function convertPage(text, page, language) {
  const heading = text.match(/^# (.+)$/m);
  if (!heading) throw new Error(`${page} has no "# Heading" line`);
  const body = text.replace(heading[0], "").trimStart();

  // Links inside code blocks are left as they are.
  const parts = body.split(/^(```[\s\S]*?^```)/m);
  const converted = parts.map((part) =>
    part.startsWith("```")
      ? part
      : part.replace(/\]\(([^)\s]+)\)/g, (_, target) => `](${convertLink(target, page, language)})`),
  );

  return `---\ntitle: ${JSON.stringify(heading[1])}\n---\n\n${converted.join("")}`;
}

const languagesRoot = path.join(repoRoot, "docs/i18n/languages");
const languages = (await readdir(languagesRoot, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

await rm(outRoot, { recursive: true, force: true });

let count = 0;
for (const language of [null, ...languages]) {
  for (const page of pages) {
    const source = language ? path.join(languagesRoot, language, page) : path.join(repoRoot, page);
    if (!existsSync(source)) continue;

    const outFile = path.join(outRoot, language ?? "", page.replace(/README\.md$/, "index.md"));
    await mkdir(path.dirname(outFile), { recursive: true });
    await writeFile(outFile, convertPage(await readFile(source, "utf8"), page, language));
    count++;
  }
}

// `npm run site` (scripts/site.mjs) shows its own progress, so the count is printed only for maintainers.
if (process.env.SITE_FOR_TRAINEES !== "1") {
  console.log(`Copied ${count} pages. Languages: English, ${languages.join(", ")}.`);
}
