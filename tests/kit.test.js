import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = new URL(".", import.meta.url).pathname;

function read(relativePath) {
  return readFileSync(new URL("../" + relativePath, import.meta.url), "utf8");
}

const PAGES = [
  "index.html",
  "printables/medication-list.html",
  "printables/emergency-contacts.html",
  "printables/appointment-tracker.html",
  "printables/password-log.html",
  "printables/benefits-checklist.html",
];

test("every required page exists and is readable", () => {
  for (const page of PAGES) {
    assert.doesNotThrow(() => read(page), `${page} should exist`);
  }
});

test("css/print-kit.css exists", () => {
  assert.doesNotThrow(() => read("css/print-kit.css"));
});

test("index.html links to all five printable forms", () => {
  const index = read("index.html");
  for (const page of PAGES.slice(1)) {
    const file = page.replace("printables/", "").replace(".html", "");
    assert.ok(index.includes(`printables/${file}.html`), `index links ${file}`);
  }
});

test("every printable page credits Asdale Dynamics, LLC", () => {
  for (const page of PAGES.slice(1)) {
    const html = read(page);
    assert.ok(/Asdale Dynamics, LLC/.test(html), `${page} credits Asdale Dynamics, LLC`);
    assert.ok(
      /Copyright \(c\) 2026 Asdale Dynamics, LLC/.test(html),
      `${page} carries exact copyright line`
    );
  }
});

test("index.html credits Asdale Dynamics, LLC", () => {
  const html = read("index.html");
  assert.ok(/Asdale Dynamics, LLC/.test(html));
  assert.ok(/Copyright \(c\) 2026 Asdale Dynamics, LLC/.test(html));
});

test("every page links the shared stylesheet", () => {
  for (const page of PAGES) {
    const html = read(page);
    assert.ok(
      html.includes('href="../css/print-kit.css"') || html.includes('href="css/print-kit.css"'),
      `${page} links print-kit.css`
    );
  }
});

test("stylesheet sets large print sizes", () => {
  const css = read("css/print-kit.css");
  assert.ok(/\bfont-size:\s*18px\b/.test(css), "18 px body text");
  assert.ok(/h1\s*\{\s*[^}]*\bfont-size:\s*28px\b/.test(css), "28 px h1");
  assert.ok(/h2\s*\{\s*[^}]*\bfont-size:\s*24px\b/.test(css), "24 px h2");
  assert.ok(/@media print/.test(css), "@media print rules");
});

test("every page contains fillable fields", () => {
  for (const page of PAGES.slice(1)) {
    const html = read(page);
    assert.ok(html.includes('class="fill-line"'), `${page} has fill lines`);
    assert.ok(html.includes('class="fill-box"'), `${page} has fill boxes`);
  }
});

test("no placeholder or stub content anywhere", () => {
  const terms = ["TODO", "FIXME", "Lorem ipsum", "placeholder", "example.com"];
  const files = [...PAGES, "css/print-kit.css"];
  for (const file of files) {
    const content = read(file);
    for (const term of terms) {
      assert.ok(!content.includes(term), `${file} must not contain "${term}"`);
    }
  }
});
