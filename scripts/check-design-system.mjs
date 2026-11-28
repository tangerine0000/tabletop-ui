#!/usr/bin/env node
/**
 * Design system linter for games built with `tabletop-ui`.
 *
 * Fails when a file under the target directories introduces:
 *   1. A raw color (#hex, rgb(), hsl()) outside token/theme files
 *   2. A font-size outside the --fs-* type scale (or inherit / 0 / relative em)
 *   3. A `font:` shorthand missing a --fs-* token or relative em size
 *   4. An inline `style="..."` attribute in HTML/JSX
 */
import fs from "node:fs";
import path from "node:path";

const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/g;
const FONT_SIZE = /font-size\s*:\s*([^;}]+)/g;
const FONT_SHORTHAND = /(?<![\w-])font\s*:\s*([^;}]+)/g;
const STYLE_ATTR = /(?<![\w:-])style\s*=\s*["']/g;
const SIZE_OK = /^(var\(--fs-[a-z0-9-]+\)|inherit|0|[0-9.]+em)$/;
const REL_SIZE = /(^|\s)[0-9.]+em(\/|\s|$)/;

const EXTENSIONS = new Set([".css", ".ts", ".tsx", ".jsx", ".html"]);

function stripComments(text, ext) {
  let out = text.replace(/\/\*[\s\S]*?\*\//g, (m) => "\n".repeat((m.match(/\n/g) || []).length));
  if (ext !== ".css" && ext !== ".html") {
    out = out.replace(/\/\/[^\n]*/g, (m) => " ".repeat(m.length));
  }
  return out;
}

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

function collectFiles(dir, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === "dist-showcase" || entry.name.startsWith(".")) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, result);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      result.push(full);
    }
  }
  return result;
}

function isTokenFile(filePath) {
  const base = path.basename(filePath);
  return base === "tokens.css" || filePath.includes(`${path.sep}themes${path.sep}`) || base.endsWith(".tokens.json") || base === "tokens.generated.ts";
}

function checkFile(filePath, cwd, errors) {
  const ext = path.extname(filePath);
  const raw = fs.readFileSync(filePath, "utf8");
  const text = stripComments(raw, ext);
  const rel = path.relative(cwd, filePath);

  if (!isTokenFile(filePath)) {
    const scan = text.replace(/url\([^)]*\)/g, (m) => " ".repeat(m.length));
    for (const m of scan.matchAll(RAW_COLOR)) {
      errors.push(`${rel}:${lineOf(text, m.index)}: raw color '${m[0]}'. Use a CSS variable from tokens.css.`);
    }
  }

  if (ext === ".css" && !isTokenFile(filePath)) {
    for (const m of text.matchAll(FONT_SIZE)) {
      const value = m[1].trim();
      if (!SIZE_OK.test(value)) {
        errors.push(`${rel}:${lineOf(text, m.index)}: font-size '${value}' is not on the type scale. Use a --fs-* token.`);
      }
    }
    for (const m of text.matchAll(FONT_SHORTHAND)) {
      const value = m[1].trim();
      if (value !== "inherit" && !value.includes("var(--fs-") && !REL_SIZE.test(value)) {
        errors.push(`${rel}:${lineOf(text, m.index)}: font '${value}' has no --fs-* size.`);
      }
    }
  }

  if (ext === ".html" || ext === ".tsx" || ext === ".jsx") {
    for (const m of text.matchAll(STYLE_ATTR)) {
      errors.push(`${rel}:${lineOf(text, m.index)}: inline style attribute. Use a CSS class or CSS custom property.`);
    }
  }
}

function main() {
  const cwd = process.cwd();
  const args = process.argv.slice(2);
  const targets = args.length > 0 ? args : ["src"];
  const files = targets.flatMap((t) => collectFiles(path.resolve(cwd, t)));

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
