// Free Senior Printables Kit - build script
// Validates that every printable page and asset is in place and print-ready.
// Credit: Asdale Dynamics, LLC (Copyright (c) 2026 Asdale Dynamics, LLC)

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = new URL(".", import.meta.url).pathname;

const REQUIRED_PAGES = [
  "index.html",
  "printables/medication-list.html",
  "printables/emergency-contacts.html",
  "printables/appointment-tracker.html",
  "printables/password-log.html",
  "printables/benefits-checklist.html",
];

const REQUIRED_ASSETS = ["css/print-kit.css"];

function read(relativePath) {
  return readFileSync(new URL("../" + relativePath, import.meta.url), "utf8");
}

let failures = 0;

function fail(message) {
  failures += 1;
  console.error(`FAIL: ${message}`);
}

function pass(message) {
  console.log(`ok: ${message}`);
}

// 1. Every required file exists and is readable.
for (const page of REQUIRED_PAGES) {
  try {
    read(page);
    pass(`${page} exists`);
  } catch (error) {
    fail(`${page} is missing or unreadable`);
  }
}

for (const asset of REQUIRED_ASSETS) {
  try {
    read(asset);
    pass(`${asset} exists`);
  } catch (error) {
    fail(`${asset} is missing or unreadable`);
  }
}

// 2. Every printable page credits Asdale Dynamics, LLC.
for (const page of REQUIRED_PAGES.slice(1)) {
  const html = read(page);
  if (/Asdale Dynamics, LLC/.test(html)) {
    pass(`${page} credits Asdale Dynamics, LLC`);
  } else {
    fail(`${page} missing credit to Asdale Dynamics, LLC`);
  }
  if (/Copyright \(c\) 2026 Asdale Dynamics, LLC/.test(html)) {
    pass(`${page} carries the 2026 copyright line`);
  } else {
    fail(`${page} missing exact copyright line`);
  }
}

// 3. Every page links the shared large-print stylesheet.
for (const page of REQUIRED_PAGES) {
  const html = read(page);
  if (html.includes('href="../css/print-kit.css"') || html.includes('href="css/print-kit.css"')) {
    pass(`${page} links print-kit.css`);
  } else {
    fail(`${page} does not link print-kit.css`);
  }
}

// 4. The stylesheet sets large print sizes (18 px body, 24 px headings).
const css = read("css/print-kit.css");
if (/\bfont-size:\s*18px\b/.test(css)) {
  pass("CSS uses 18 px body text");
} else {
  fail("CSS missing 18 px body text");
}
if (/h1\s*\{\s*[^}]*\bfont-size:\s*28px\b/.test(css)) {
  pass("CSS uses 28 px h1 headings");
} else {
  fail("CSS missing 28 px h1 headings");
}
if (/h2\s*\{\s*[^}]*\bfont-size:\s*24px\b/.test(css)) {
  pass("CSS uses 24 px h2 headings");
} else {
  fail("CSS missing 24 px h2 headings");
}
if (/@media print/.test(css)) {
  pass("CSS includes @media print rules");
} else {
  fail("CSS missing @media print rules");
}

// 5. No placeholder or stub content in the kit.
const placeholderTerms = ["TODO", "Lorem ipsum", "placeholder", "example.com", "FIXME"];
let scanned = 0;
for (const file of [...REQUIRED_PAGES, ...REQUIRED_ASSETS]) {
  const content = read(file);
  scanned += 1;
  for (const term of placeholderTerms) {
    if (content.includes(term)) {
      fail(`${file} contains placeholder term: ${term}`);
    }
  }
}
pass(`Scanned ${scanned} files for placeholder content`);

if (failures > 0) {
  console.error(`\nBuild failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(`\nBuild passed: all ${REQUIRED_PAGES.length + REQUIRED_ASSETS.length} kit files validated.`);
process.exit(0);
