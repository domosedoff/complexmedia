import assert from "node:assert/strict";
import { getSeoPeriod, getSeoQueryTarget, latestPosition, seoQueryGroups, trackedQueries } from "../src/seoDashboard.ts";

assert.deepEqual(getSeoPeriod(undefined, undefined, "2026-07-30"), {
  start: "2026-07-01",
  end: "2026-07-30",
});
assert.deepEqual(getSeoPeriod("2026-07-10", "2026-07-01", "2026-07-30"), {
  start: "2026-06-02",
  end: "2026-07-01",
});
assert.deepEqual(
  latestPosition(
    [
      { date: "2026-07-22", position: 20, clicks: 0, impressions: 1 },
      { date: "2026-07-28", position: 16, clicks: 1, impressions: 2 },
      { date: "2026-07-29", position: 14, clicks: 1, impressions: 3 },
    ],
    "2026-07-30",
  ),
  { position: 14, day: 2, week: 6 },
);

assert.equal(trackedQueries.length, 50);
assert.equal(new Set(trackedQueries).size, 50);
assert.equal(new Set(seoQueryGroups.map(({ href }) => href)).size, 14);
assert.equal(getSeoQueryTarget("ии на базе знаний компании")?.href, "/services/ai-platform");
assert.equal(getSeoQueryTarget("корпоративная база знаний")?.href, "/solutions/corporate-knowledge-base");
assert.equal(getSeoQueryTarget("автоматизация записи в клинику")?.href, "/cases/cosmetology-clinic");
assert.equal(getSeoQueryTarget("crm для салона красоты")?.href, "/cases/beauty-appointment-scheduling");

console.log("SEO dashboard checks passed");
