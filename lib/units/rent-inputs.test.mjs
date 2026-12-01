import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// Check the JSX wiring as well as the persistence tests in core.test.mjs.
// The browser's default for a number input without a step is one whole dollar.
const app = readFileSync(new URL("../../property-management-app.jsx", import.meta.url), "utf8");
const details = readFileSync(new URL("../../phase2-components.jsx", import.meta.url), "utf8");

test("the shared input forwards the requested step to the native number input", () => {
  const input = app.slice(app.indexOf("export const Inp ="), app.indexOf("export const Sel ="));
  assert.match(input, /<input\b[^>]*\bstep=\{step\}/);
});

test("each rent and payment amount field requests one-cent increments", () => {
  for (const [source, values] of [
    [app, ["editForm.monthlyRent", "editForm.rentAmount", "form.rentAmount", "payForm.amount"]],
    [details, ["form.monthlyRent", "form.monthlyRent"]],
  ]) {
    const fields = [...source.matchAll(/<Inp\s[\s\S]*?\/>/g)]
      .map(([tag]) => ({ tag, value: tag.match(/\bvalue=\{([\w.]+)\}/)?.[1] }))
      .filter(({ value }) => values.includes(value));
    assert.deepEqual(fields.map(({ value }) => value).sort(), [...values].sort());
    for (const { tag, value } of fields) assert.match(tag, /\bstep="0\.01"/, value);
  }
});
