import test from "node:test";
import assert from "node:assert/strict";
import { walk, stops } from "../src/data/walking.ts";

function trip(a, b, avoid = []) {
  return walk(
    stops.findIndex((s) => s.name === a),
    stops.findIndex((s) => s.name === b),
    avoid,
  );
}
test("Clough to IC prioritizes stair avoidance over distance", () => {
  const base = trip("Clough", "Instructional Center");
  const preferred = trip("Clough", "Instructional Center", ["Stairs"]);
  assert.equal(base.meters, 557);
  assert.equal(base.obstacles.filter((o) => o.kind === "Stairs").length, 6);
  assert.equal(preferred.meters, 688);
  assert.deepEqual(preferred.obstacles, []);
});
test("When one encounter is unavoidable, choose the shortest walk with one encounter", () => {
  const r = trip("Clough", "College of Computing", [
    "Stairs",
    "Crossings",
    "Inclines",
  ]);
  assert.deepEqual(
    r.obstacles.map((o) => o.kind),
    ["Inclines"],
  );
  assert.equal(r.meters, 342);
});
test("Each mapped feature can change a route without excluding other types", () => {
  for (const [a, b, kind] of [
    ["College of Computing", "Klaus", "Bridges"],
    ["Howey", "Mason Building", "Construction"],
    ["Clough", "Howey", "Inclines"],
    ["Clough", "Kendeda", "Crossings"],
  ]) {
    const encounters = (route) =>
      route.obstacles.filter((o) => o.kind === kind).length;
    assert.ok(encounters(trip(a, b, [kind])) < encounters(trip(a, b)), kind);
  }
});
