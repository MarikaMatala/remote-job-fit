const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const test = require("node:test");

function loadExplorer() {
  const elements = new Map();
  function node(id, initial = {}) {
    if (!elements.has(id)) {
      const listeners = {};
      elements.set(id, {
        id, value: "", innerHTML: "", textContent: "", dataset: {}, listeners,
        addEventListener(type, callback) { listeners[type] = callback; },
        querySelectorAll() { return []; },
        scrollIntoView() {},
        ...initial,
      });
    }
    return elements.get(id);
  }
  node("skills", {value:"viestintä, sisällöntuotanto, editointi, valokuvaus"});
  node("role-search");
  node("role-category");
  node("role-summary");
  node("role-results");
  node("source-cards");
  node("demo-language");
  node("job-title");
  node("workspace");
  const document = {
    documentElement: {lang:"fi"},
    getElementById: id => node(id),
  };
  let observerCallback;
  class MutationObserver {
    constructor(callback) { observerCallback = callback; }
    observe() {}
  }
  const context = {document, MutationObserver, matchMedia:()=>({matches:true})};
  const source = fs.readFileSync("docs/role-explorer.js", "utf8");
  vm.runInNewContext(source, context);
  return {node, document, refreshLanguage:()=>observerCallback?.()};
}

test("role explorer offers bilingual roles across the requested fields", () => {
  const {node} = loadExplorer();
  const html = node("role-results").innerHTML;
  for (const role of ["Frontend Developer","IT Support Specialist","IoT Specialist","Communications Assistant","SEO Specialist","Video Editor"]) {
    assert.ok(html.includes(role), "Expected role title: " + role);
  }
  assert.ok(node("role-summary").textContent.includes("työnimikettä"));
});

test("Finnish profile keywords affect role ordering and overlap", () => {
  const {node} = loadExplorer();
  const html = node("role-results").innerHTML;
  assert.ok(html.indexOf("Viestintäassistentti") < html.indexOf("Junior-ohjelmistokehittäjä"));
  assert.match(html, /4\/7 osumaa|3\/7 osumaa|2\/7 osumaa/);
});

test("category and text filters narrow the role list", () => {
  const {node} = loadExplorer();
  node("role-category").value = "marketing";
  node("role-category").listeners.change({target:node("role-category")});
  assert.match(node("role-results").innerHTML, /SEO Specialist/);
  assert.doesNotMatch(node("role-results").innerHTML, /IT Support Specialist/);
  node("role-search").value = "SEO";
  node("role-search").listeners.input({target:node("role-search")});
  assert.match(node("role-results").innerHTML, /SEO Specialist/);
  assert.doesNotMatch(node("role-results").innerHTML, /Marketing Assistant/);
});

test("source directory links to original providers and labels manual search", () => {
  const {node} = loadExplorer();
  const html = node("source-cards").innerHTML;
  for (const name of ["Remotive","Remote OK","Jobs Portal Finland","Work in Finland","EURES","Työmarkkinatori"]) {
    assert.ok(html.includes(name));
  }
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /Manuaalinen haku/);
});

test("role explorer does not fetch or scrape job sites", () => {
  const source = fs.readFileSync("docs/role-explorer.js", "utf8");
  assert.doesNotMatch(source, /fetch\s*\(|XMLHttpRequest|MutationObserver\s*\([^)]*fetch/i);
});

test("role cards switch to English when the page language changes", () => {
  const {node, document, refreshLanguage} = loadExplorer();
  document.documentElement.lang = "en";
  refreshLanguage();
  assert.match(node("role-results").innerHTML, /Communications Assistant/);
  assert.ok(node("role-summary").textContent.includes("role titles"));
});

test("public demo source files contain real line breaks, not visible escape text", () => {
  const html = fs.readFileSync("docs/index.html", "utf8");
  const css = fs.readFileSync("docs/role-explorer.css", "utf8");
  assert.equal(html.includes("\\n"), false);
  assert.equal(css.includes("\\n"), false);
  assert.match(html, /<a href="#role-explorer"/);
  assert.match(html, /<section class="role-explorer" id="role-explorer">/);
  assert.match(html, /<section class="source-directory" id="sources">/);
  assert.ok(css.includes(".role-legend{"));
});
