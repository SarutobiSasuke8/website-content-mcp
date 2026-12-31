import assert from "node:assert/strict";
import test from "node:test";

import { JSDOM } from "jsdom";

import { queryAllInOrder } from "../src/dom-order.js";
import { extractFacts } from "../src/facts.js";

const HTML = `<!doctype html><html><body><main>
<ul><li><h3>First</h3></li></ul>
<h2>Second</h2>
<h3 class="plan-name">Third</h3>
<h4>Fourth</h4>
<div role="heading">Fifth</div>
<h2>Sixth</h2>
</main></body></html>`;

const MIXED = "h2, h3, h4, [role='heading'], [class*='plan-name' i]";

void test("a mixed selector list is returned in page order, once per element", () => {
  const doc = new JSDOM(HTML).window.document;
  const texts = queryAllInOrder(doc.body, MIXED).map((element) => element.textContent);
  assert.deepEqual(texts, ["First", "Second", "Third", "Fourth", "Fifth", "Sixth"]);
});

void test("an empty result and an invalid selector behave like querySelectorAll", () => {
  const doc = new JSDOM(HTML).window.document;
  assert.deepEqual(queryAllInOrder(doc.body, "table"), []);
  assert.throws(() => queryAllInOrder(doc.body, "h2[["));
});

void test("the page outline follows the page, whatever order the headings are declared in", () => {
  const outline = extractFacts(HTML, "https://x.test/").outline ?? [];
  assert.deepEqual(outline.map((entry) => entry.text), ["First", "Second", "Third", "Sixth"]);
});
