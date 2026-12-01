import test from "node:test";
import assert from "node:assert/strict";
import { isZelleHistory } from "./status.js";

test("History includes auto-posted and manually resolved events in source order", () => {
  const statuses = ["confirmed", "needs_review", "auto_posted", "linked", "ignored", "acknowledged", null];
  const events = statuses.map(status => ({ status }));
  assert.deepEqual(events.filter(isZelleHistory).map(event => event.status),
    ["confirmed", "auto_posted", "linked", "ignored", "acknowledged"]);
});
