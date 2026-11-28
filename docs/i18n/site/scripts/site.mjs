// `npm run site`: builds the site and serves it, for trainees.
// A trainee sees a spinner while the site builds, then the address to open. The address is printed only when the site answers.
// Maintainers use `npm run site:build` (full log and link check) or `npm run site:dev` (reloads on every edit).

import path from "node:path";
import { spinner } from "@clack/prompts";

// astro.config.mjs reads this and leaves out the link check, which prints a report that cannot be switched off.
process.env.SITE_FOR_TRAINEES = "1";
const { build, preview } = await import("astro");

const root = path.resolve(import.meta.dirname, "..");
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
