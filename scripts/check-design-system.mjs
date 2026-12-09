#!/usr/bin/env node
/**
 * Design system linter for games built with `tabletop-ui`.
 *
 * Fails when a file under the target paths introduces:
 *   1. A raw color (#hex, rgb(), hsl()) outside token/theme files
 *   2. A font-size outside the --fs-* type scale (or inherit / 0 / relative em / clamp/calc with --fs-*)
 *   3. A `font:` shorthand missing a --fs-* token, inherit, or relative em size
 *   4. An inline `style="..."` attribute in HTML/JSX
 *
 * Options:
 *   --ignore <path-or-prefix>  Skip files matching this relative path or directory prefix (repeatable)
 *
 * Inline escape hatch:
 *   Add `tabletop-ui-lint-disable-next-line` in a comment on the line immediately before (or on) a line.
 */
import fs from "node:fs";
import path from "node:path";

const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/g;
const FONT_SIZE = /font-size\s*:\s*([^;}]+)/g;
const FONT_SHORTHAND = /(?<![\w-])font\s*:\s*([^;}]+)/g;
const STYLE_ATTR = /(?<![\w:-])style\s*=\s*["']/g;
const SIZE_OK =
  /^(?:var\(--fs-[a-z0-9-]+\)|inherit|0|[0-9.]+em|clamp\([^;{}]*var\(--fs-[a-z0-9-]+\)[^;{}]*\)|calc\([^;{}]*var\(--fs-[a-z0-9-]+\)[^;{}]*\))(?:\s*!important)?$/;
const REL_SIZE = /(^|\s)[0-9.]+em(\/|\s|$)/;

const EXTENSIONS = new Set([".css", ".ts", ".tsx", ".jsx", ".html"]);

function stripComments(text, ext) {
  let out = text.replace(/\/\*[\s\S]*?\*\//g, (m) => "\n".repeat((m.match(/\n/g) || []).length));
  if (ext !== ".css" && ext !== ".html") {
    out = out.replace(/\/\/[^\n]*/g, (m) => " ".repeat(m.length));
  }
  return out;
}

function getDisabledLines(raw) {
  const lines = raw.split("\n");
  const disabled = new Set();
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i].includes("tabletop-ui-lint-disable-next-line")) {
      disabled.add(i + 2); // next 1-based line
    }
    if (lines[i].includes("tabletop-ui-lint-disable-line")) {
      disabled.add(i + 1); // current 1-based line
    }
  }
  return disabled;
}

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

function matchesIgnore(relPath, ignores) {
  const norm = relPath.replace(/\\/g, "/");
  for (const rawIgn of ignores) {
    const ign = rawIgn.replace(/\\/g, "/").replace(/\/+$/, "");
    if (!ign) continue;
    if (norm === ign || norm.startsWith(`${ign}/`)) {
      return true;
    }
  }
  return false;
}

function collectFiles(targetPath, cwd, ignores, result = []) {
  if (!fs.existsSync(targetPath)) return result;
  const stat = fs.statSync(targetPath);
  const rel = path.relative(cwd, targetPath).replace(/\\/g, "/");
  if (rel && matchesIgnore(rel, ignores)) {
    return result;
  }
  if (stat.isFile()) {
    if (EXTENSIONS.has(path.extname(targetPath))) {
      result.push(targetPath);
    }
    return result;
  }
  if (!stat.isDirectory()) return result;

  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (
      entry.name === "node_modules" ||
      entry.name === "dist" ||
      entry.name === "dist-showcase" ||
      entry.name.startsWith(".")
    ) {
      continue;
    }
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, cwd, ignores, result);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      const childRel = path.relative(cwd, full).replace(/\\/g, "/");
      if (!matchesIgnore(childRel, ignores)) {
        result.push(full);
      }
    }
  }
  return result;
}

function isTokenFile(filePath) {
  const base = path.basename(filePath);
  return (
    base === "tokens.css" ||
    filePath.includes(`${path.sep}themes${path.sep}`) ||
    base.endsWith(".tokens.json") ||
    base === "tokens.generated.ts"
  );
}

function checkFile(filePath, cwd, errors) {
  const ext = path.extname(filePath);
  const raw = fs.readFileSync(filePath, "utf8");
  const disabled = getDisabledLines(raw);
  const text = stripComments(raw, ext);
  const rel = path.relative(cwd, filePath).replace(/\\/g, "/");

  if (!isTokenFile(filePath)) {
    const scan = text.replace(/url\([^)]*\)/g, (m) => " ".repeat(m.length));
    for (const m of scan.matchAll(RAW_COLOR)) {
      const ln = lineOf(text, m.index);
      if (disabled.has(ln)) continue;
      errors.push(`${rel}:${ln}: raw color '${m[0]}'. Use a CSS variable from tokens.css.`);
    }
  }

  if (ext === ".css" && !isTokenFile(filePath)) {
    for (const m of text.matchAll(FONT_SIZE)) {
      const ln = lineOf(text, m.index);
      if (disabled.has(ln)) continue;
      const value = m[1].trim();
      if (!SIZE_OK.test(value)) {
        errors.push(`${rel}:${ln}: font-size '${value}' is not on the type scale. Use a --fs-* token.`);
      }
    }
    for (const m of text.matchAll(FONT_SHORTHAND)) {
      const ln = lineOf(text, m.index);
      if (disabled.has(ln)) continue;
      const value = m[1].trim();
      if (
        value !== "inherit" &&
        !/\binherit\b/.test(value) &&
        !value.includes("var(--fs-") &&
        !REL_SIZE.test(value)
      ) {
        errors.push(`${rel}:${ln}: font '${value}' has no --fs-* size.`);
      }
    }
  }

  if (ext === ".html" || ext === ".tsx" || ext === ".jsx") {
    for (const m of text.matchAll(STYLE_ATTR)) {
      const ln = lineOf(text, m.index);
      if (disabled.has(ln)) continue;
      errors.push(`${rel}:${ln}: inline style attribute. Use a CSS class or CSS custom property.`);
    }
  }
}

function parseArgs(argv) {
  const targets = [];
  const ignores = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--ignore" && i + 1 < argv.length) {
      ignores.push(argv[++i]);
    } else if (arg.startsWith("--ignore=")) {
      ignores.push(arg.slice("--ignore=".length));
    } else {
      targets.push(arg);
    }
  }
  return { targets: targets.length > 0 ? targets : ["src"], ignores };
}

function main() {
  const cwd = process.cwd();
  const { targets, ignores } = parseArgs(process.argv.slice(2));
  const files = Array.from(
    new Set(targets.flatMap((t) => collectFiles(path.resolve(cwd, t), cwd, ignores)))
  );

  if (files.length === 0) {
    console.log("Design system check: no matching files found.");
    process.exit(0);
  }

  const errors = [];
  for (const file of files) {
    checkFile(file, cwd, errors);
  }

  if (errors.length > 0) {
    console.error("Design system check failed:");
    for (const err of errors) {
      console.error("  " + err);
    }
    console.error(`${errors.length} problem(s).`);
    process.exit(1);
  }

  console.log(`Design system check passed (${files.length} file(s) checked).`);
}

main();
