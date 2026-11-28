const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

function load(file) {
  const source = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const mod = { exports: {} };
  new Function("module", "exports", outputText)(mod, mod.exports);
  return mod.exports;
}

const { parseSkills, parseBullets } = load("src/lib/verify-text.ts");
const { extractAvatar, getPublicAvatar } = load("src/lib/verify-profile.ts");

test("skills split on commas, lines, semicolons, bullets and dashes", () => {
  assert.deepEqual(parseSkills("Python, React; OCR\n- CI/CD\n• Testing (unit, e2e)"), [
    "Python", "React", "OCR", "CI/CD", "Testing (unit, e2e)",
  ]);
  assert.deepEqual(parseSkills("Cross-functional collaboration"), ["Cross-functional collaboration"]);
});

test("bullets split a one-line comma list", () => {
  assert.deepEqual(parseBullets("Dashboard, CI automation, Compliance pipeline"), [
    "Dashboard", "CI automation", "Compliance pipeline",
  ]);
});

test("bullets keep sentences with commas whole", () => {
  assert.deepEqual(parseBullets("Built ingestion, OCR and rules.\n- Wrote documentation, reports."), [
    "Built ingestion, OCR and rules.", "Wrote documentation, reports.",
  ]);
  assert.deepEqual(parseBullets("Built ingestion, OCR and rules."), ["Built ingestion, OCR and rules."]);
});

test("bullets rejoin sentences broken across lines", () => {
  assert.deepEqual(parseBullets("Built it.\nImplemented ingestion\nOCR and rules.\nShipped it."), [
    "Built it.", "Implemented ingestion, OCR and rules.", "Shipped it.",
  ]);
});

test("empty values produce no items", () => {
  assert.deepEqual(parseBullets("  \n "), []);
  assert.deepEqual(parseSkills(undefined), []);
});

test("avatar is read only from the profile image", () => {
  const html = '<img src="/logo.png" alt="Olyxee"/><img src="data:image/jpeg;base64,AAAA" alt="A B profile" class="x"/>';
  assert.equal(extractAvatar(html), "data:image/jpeg;base64,AAAA");
  assert.equal(extractAvatar('<img src="/logo.png" alt="Olyxee"/>'), null);
  assert.equal(extractAvatar('<img src="javascript:alert(1)" alt="A profile"/>'), null);
});

test("avatar lookup failure returns null", async () => {
  assert.equal(await getPublicAvatar("http://127.0.0.1:1", "x"), null);
});
