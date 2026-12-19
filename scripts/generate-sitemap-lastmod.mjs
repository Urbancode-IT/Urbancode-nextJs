#!/usr/bin/env node
/**
 * Writes lib/data/sitemapLastmod.json: for each source path that feeds a
 * sitemap URL, the date of the last git commit that changed it.
 *
 * Run before committing page changes (it also runs as `prebuild`):
 *   npm run sitemap:lastmod
 *
 * It needs the full git history. In a shallow clone (Vercel builds clone
 * only the last few commits) every older file would look as if it changed in
 * the oldest fetched commit, so the script leaves the committed file as it is.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, statSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allSitemapSourcePaths } from "../lib/sitemapSources.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "lib/data/sitemapLastmod.json");
const APP_DEPTH = 3;
const SKIP_DIRS = new Set(["components", "api", "styles", "hooks", "utils", "schemas", "data"]);

function git(args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
}

function skip(reason) {
  console.log(`[sitemap:lastmod] ${reason}; keeping ${path.relative(ROOT, OUT)} as committed.`);
  process.exit(0);
}

try {
  git(["rev-parse", "--git-dir"]);
} catch {
  skip("no git repository");
}
if (git(["rev-parse", "--is-shallow-repository"]) === "true") {
  skip("shallow clone");
}

function appRouteDirs(dir = "app", depth = 1, out = []) {
  for (const name of readdirSync(path.join(ROOT, dir))) {
    const rel = `${dir}/${name}`;
    if (!statSync(path.join(ROOT, rel)).isDirectory()) continue;
    if (name.startsWith("_") || name === "components") continue;
    if (depth === 1 && SKIP_DIRS.has(name)) continue;
    out.push(rel);
    if (depth < APP_DEPTH) appRouteDirs(rel, depth + 1, out);
  }
  return out;
}

const paths = [...new Set([...allSitemapSourcePaths(), ...appRouteDirs()])].sort();
const manifest = {};
for (const p of paths) {
  if (!existsSync(path.join(ROOT, p))) continue;
  // :(literal) so folder names such as [slug] are not read as glob patterns.
  const date = git(["log", "-1", "--format=%cI", "--", `:(literal)${p}`]);
  if (date) manifest[p] = date;
}

const next = `${JSON.stringify(manifest, null, 2)}\n`;
const previous = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
if (next !== previous) {
  writeFileSync(OUT, next);
  console.log(`[sitemap:lastmod] updated ${Object.keys(manifest).length} paths.`);
} else {
  console.log("[sitemap:lastmod] already up to date.");
}
