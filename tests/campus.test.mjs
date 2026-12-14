import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildings,
  routeTo,
  tolls,
  consolidate,
  wires,
} from "../src/data/campus.ts";

test("the library detour saves a toll at the cost of time", () => {
  const library = buildings.indexOf("Library");
  const fast = routeTo(library, false);
  const detour = routeTo(library, true);
  assert.equal(fast.seconds, 235);
  assert.equal(fast.tolls, 1);
  assert.equal(detour.seconds, 395);
  assert.equal(detour.tolls, 0);
});

test("all destinations are reachable, with the same endpoints under either policy", () => {
  for (const i of buildings.keys()) {
    const a = routeTo(i, false),
      b = routeTo(i, true);
    assert.ok(a.seconds <= b.seconds && Number.isFinite(b.seconds));
    assert.equal(a.path[0], b.path[0]);
    assert.equal(a.path.at(-1), b.path.at(-1));
    assert.ok(b.tolls <= a.tolls);
    for (const route of [a, b]) {
      assert.equal(route.path.filter((j) => tolls.has(j)).length, route.tolls);
      assert.equal(new Set(route.path).size, route.path.length);
    }
  }
  assert.equal(routeTo(buildings.indexOf("Lab"), false).seconds, 0);
});

test("reducing the grid keeps all buildings connected and leaves the original intact", () => {
  const original = structuredClone(wires);
  const tree = consolidate(wires);
  assert.deepEqual(wires, original);
  assert.equal(tree.length, buildings.length - 1);
  const reached = new Set([0]);
  for (const i of reached) {
    for (const { a, b } of tree) {
      if (i === a) reached.add(b);
      if (i === b) reached.add(a);
    }
  }
  assert.equal(reached.size, buildings.length);
  const length = (edges) => edges.reduce((sum, e) => sum + e.meters, 0);
  assert.ok(length(tree) < length(wires));
  assert.deepEqual(
    consolidate([
      { a: 0, b: 1, meters: 9 },
      { a: 0, b: 2, meters: 3 },
      { a: 1, b: 2, meters: 2 },
    ]).map((e) => e.meters),
    [2, 3],
  );
});
