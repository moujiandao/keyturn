import { readMigratedStorage } from "../storage/index.js";

export function readLedgerFilters(storageEntry, storage) {
  let saved;
  try {
    saved = JSON.parse(readMigratedStorage(storageEntry, storage));
  } catch {
    // Invalid stored preferences use the same defaults as a first visit.
  }
  return {
    month: typeof saved?.month === "string" ? saved.month : "all",
    propertyId: typeof saved?.propertyId === "string" ? saved.propertyId : "all",
    match: ["exact", "variance"].includes(saved?.match) ? saved.match : "all",
    query: typeof saved?.query === "string" ? saved.query : "",
  };
}
