#!/usr/bin/env node
/**
 * Lighthouse App security guard.
 *
 * Fails on patterns that can break the non-negotiable contract in AGENTS.md:
 * SSRF, rate-limit bypass, token drift, barrels, unsafe HTML, client secrets
 * and PageSpeed payload persistence.
 *
 * Exceptions must be justified in the PR and added to the narrow allowlists
 * below. Never remove a check to make the script pass.
 */
import { readdir, readFile } from "node:fs/promises";
import { extname, relative, sep } from "node:path";

const ROOT = process.cwd();
const SRC = `${ROOT}/src`;
const SKIP_DIRS = new Set([
  ".git",
  ".next",
  "coverage",
  "dist",
  "node_modules",
]);
const SOURCE_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
]);

const ALLOWED_FETCH = [
  /^src\/shared\/infrastructure\//,
  /^src\/features\/[^/]+\/infrastructure\//,
];
const ALLOWED_CLIENT_IP = new Set([
  "src/shared/infrastructure/security/client-ip.ts",
]);
const ALLOWED_HTML = new Set();
const ALLOWED_LOCAL_STORAGE = new Set();
const ALLOWED_BARRELS = new Set();

const errors = [];
const rel = (file) => relative(ROOT, file).split(sep).join("/");
const isTest = (file) => /\.(test|spec)\.[cm]?[jt]sx?$/.test(file);

function fail(file, line, message) {
  errors.push({ file, line, message });
}

function lineOf(content, index) {
  return content.slice(0, index).split("\n").length;
}

function matchAll(content, regex) {
  const matches = [];
  const global = new RegExp(
    regex.source,
    regex.flags.includes("g") ? regex.flags : `${regex.flags}g`,
  );
  let match;
  while ((match = global.exec(content)) !== null) {
    matches.push(match);
    if (match.index === global.lastIndex) global.lastIndex += 1;
  }
  return matches;
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = `${dir}/${entry.name}`.replaceAll("\\", "/");
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) files.push(...(await walk(full)));
      continue;
    }
    if (SOURCE_EXTENSIONS.has(extname(entry.name))) files.push(full);
  }
  return files;
}

function checkFetch(file, content) {
  if (isTest(file)) return;
  if (ALLOWED_FETCH.some((pattern) => pattern.test(file))) return;
  for (const match of matchAll(content, /\b(?:globalThis\.)?fetch\s*\(/)) {
    fail(
      file,
      lineOf(content, match.index),
      "fetch() fuera de infraestructura. Usa un repositorio o servicio.",
    );
  }
}

function checkTrustedIp(file, content) {
  if (isTest(file) || ALLOWED_CLIENT_IP.has(file)) return;
  for (const match of matchAll(content, /x-forwarded-for/i)) {
    fail(
      file,
      lineOf(content, match.index),
      "Lectura de X-Forwarded-For fuera de getClientIp.",
    );
  }
}

function checkColors(file, content) {
  if (isTest(file) || file === "src/app/globals.css") return;

  for (const match of matchAll(
    content,
    /\b(?:rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\s*\(/i,
  )) {
    fail(
      file,
      lineOf(content, match.index),
      "Función de color prohibida. Usa tokens de globals.css.",
    );
  }

  for (const match of matchAll(
    content,
    /(?<![\w-])#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})(?![\w-])/i,
  )) {
    fail(
      file,
      lineOf(content, match.index),
      "Color hex prohibido. Usa tokens de globals.css.",
    );
  }

  const arbitraryColor =
    /\b(?:bg|text|border|ring|fill|stroke|from|via|to|outline|decoration|shadow)-\[(?:#|rgb|rgba|hsl|hsla|oklch|oklab|color:)/i;
  for (const match of matchAll(content, arbitraryColor)) {
    fail(
      file,
      lineOf(content, match.index),
      "Color arbitrario de Tailwind prohibido. Usa tokens.",
    );
  }

  const arbitrarySpacing =
    /\b(?:p[trblxy]?|m[trblxy]?|gap(?:-[xy])?|space-[xy]|size|text|leading|tracking|rounded(?:-[a-z]+)?)-\[(?:-?\d*\.?\d+)(?:px|rem|em|vh|vw|%)\]/i;
  for (const match of matchAll(content, arbitrarySpacing)) {
    fail(
      file,
      lineOf(content, match.index),
      "Valor arbitrario de Tailwind prohibido. Usa la escala del design system.",
    );
  }

  for (const match of matchAll(content, /\bshadow(?:-[a-z]+)?-\[[^\]]+\]/i)) {
    fail(
      file,
      lineOf(content, match.index),
      "Sombra arbitraria prohibida. Usa tokens.",
    );
  }
}

function checkBarrels(file, content) {
  if (ALLOWED_BARRELS.has(file)) return;

  const name = file.split("/").at(-1);
  if (
    (file.startsWith("src/shared/") || file.startsWith("src/features/")) &&
    /^index\.(ts|tsx|js|jsx|mjs|cjs)$/.test(name)
  ) {
    fail(file, 1, "Archivo barril prohibido. Importa el archivo concreto.");
  }

  for (const match of matchAll(content, /export\s+\*\s+from\s+/)) {
    fail(file, lineOf(content, match.index), "`export *` prohibido.");
  }
}

function checkUnsafeHtml(file, content) {
  if (ALLOWED_HTML.has(file)) return;
  for (const match of matchAll(content, /dangerouslySetInnerHTML/)) {
    fail(
      file,
      lineOf(content, match.index),
      "dangerouslySetInnerHTML requiere justificación y sanitización.",
    );
  }
}

function checkClientSecrets(file, content) {
  const secretName =
    /NEXT_PUBLIC_[A-Z0-9_]*(?:SECRET|PRIVATE|PASSWORD|TOKEN|API_KEY|DATABASE|STRIPE|AUTH)[A-Z0-9_]*/i;
  for (const match of matchAll(content, secretName)) {
    fail(
      file,
      lineOf(content, match.index),
      `Variable sensible expuesta al cliente: ${match[0]}.`,
    );
  }
}

function checkPageSpeedStorage(file, content) {
  if (isTest(file) || ALLOWED_LOCAL_STORAGE.has(file)) return;
  if (!/localStorage/i.test(content)) return;
  if (
    !/(pagespeed|page_speed|lighthouse|rawpayload|raw_payload)/i.test(content)
  ) {
    return;
  }

  for (const match of matchAll(content, /localStorage/)) {
    fail(
      file,
      lineOf(content, match.index),
      "Persistir payloads de PageSpeed en localStorage está prohibido.",
    );
  }
}

function checkRawPayload(file, content) {
  if (isTest(file)) return;
  if (!/(db\/schema|\.repository\.|\.service\.)/.test(file)) return;

  for (const match of matchAll(content, /raw[_-]?payload/i)) {
    fail(
      file,
      lineOf(content, match.index),
      "El payload crudo de PageSpeed no se persiste en el MVP.",
    );
  }
}

const files = await walk(SRC);

for (const absolute of files) {
  const file = rel(absolute);
  const content = await readFile(absolute, "utf8");

  checkFetch(file, content);
  checkTrustedIp(file, content);
  checkColors(file, content);
  checkBarrels(file, content);
  checkUnsafeHtml(file, content);
  checkClientSecrets(file, content);
  checkPageSpeedStorage(file, content);
  checkRawPayload(file, content);
}

if (errors.length > 0) {
  console.error(`\nSecurity check failed: ${errors.length} issue(s).\n`);
  for (const { file, line, message } of errors) {
    console.error(`  ${file}:${line}  ${message}`);
  }
  console.error(
    "\nRevisa AGENTS.md (checks de seguridad) y justifica cualquier excepción en el PR.\n",
  );
  process.exit(1);
}

console.log(`Security check passed (${files.length} files).`);
