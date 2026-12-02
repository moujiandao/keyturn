import test from "node:test";
import assert from "node:assert/strict";
import { STORAGE_KEYS, writeStorage } from "../storage/index.js";
import { readLedgerFilters } from "./ledger-preferences.js";

const defaults = { month: "all", propertyId: "all", match: "all", query: "" };

test("restores all History filters for the same account and team only", () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  const entry = STORAGE_KEYS.zelleHistoryFilters("team-1", "user-1");
  const filters = { month: "2026-12", propertyId: "property-1", match: "variance", query: "2B" };
  assert.equal(writeStorage(entry, JSON.stringify(filters), storage), true);
  assert.deepEqual(readLedgerFilters(entry, storage), filters);
  assert.deepEqual(readLedgerFilters(STORAGE_KEYS.zelleHistoryFilters("team-2", "user-1"), storage), defaults);
  assert.deepEqual(readLedgerFilters(STORAGE_KEYS.zelleHistoryFilters("team-1", "user-2"), storage), defaults);
});

test("malformed or blocked storage does not make History unusable", () => {
  const entry = STORAGE_KEYS.zelleHistoryFilters("team-1", "user-1");
  assert.deepEqual(readLedgerFilters(entry, { getItem: () => "{" }), defaults);
  assert.deepEqual(readLedgerFilters(entry, { getItem: () => '{"match":"old","query":42}' }), defaults);
  assert.deepEqual(readLedgerFilters(entry, null), defaults);
});
