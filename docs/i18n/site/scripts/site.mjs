// `npm run site`: builds the site and serves it, for trainees.
// A trainee sees a spinner while the site builds, then the address to open. The address is printed only when the site answers.
// Maintainers use `npm run site:build` (full log and link check) or `npm run site:dev` (reloads on every edit).

import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

// The site has its own package.json, so the repo's `npm install` stays small.
// The first `npm run site` installs the site's packages. This needs only Node, so it runs before anything is imported from them.
if (!existsSync(path.join(root, "node_modules", "astro"))) {
  console.log("Installing the site's packages. The first time takes a minute or two.");
  const args = ["install", "--no-audit", "--no-fund", "--loglevel=error"];
  const npm = process.env.npm_execpath;
  const result = npm
    ? spawnSync(process.execPath, [npm, ...args], { cwd: root, stdio: "inherit" })
    : spawnSync("npm", args, { cwd: root, stdio: "inherit", shell: true });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

// astro.config.mjs reads this and leaves out the link check, which prints a report that cannot be switched off.
process.env.SITE_FOR_TRAINEES = "1";
const { spinner } = await import("@clack/prompts");
const { build, preview } = await import("astro");

const progress = spinner();
progress.start("Building the site");

try {
  await import("./sync.mjs");
  await build({ root, logLevel: "silent" });
  const server = await preview({ root, logLevel: "silent" });
  const address = server.urls?.local?.[0] ?? `http://localhost:${server.port}/`;
  progress.stop(`The site is ready: ${address}`);
  console.log("   Stop it with Ctrl+C.");
} catch (error) {
  progress.error("The site did not build.");
  console.error(error);
  process.exit(1);
}
