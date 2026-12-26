import { test } from "node:test";
import assert from "node:assert/strict";
import { suggestSkills } from "../src/data/skillSuggestions.ts";

test("terminal completions expand aliases and preserve project counts", () => {
  assert.deepEqual(
    suggestSkills("TS", (name) => (name === "typescript" ? 5 : 0)),
    [{ name: "typescript", count: 5 }],
  );
  assert.equal(suggestSkills("react q", () => 1)[0].name, "tanstack query");
  assert.deepEqual(
    suggestSkills("graphs", () => 0),
    [],
  );
});

test("exact names rank first and the menu stays within five items", () => {
  const count = (name) => (name === "c++" ? 8 : 1);
  assert.equal(suggestSkills("c", count)[0].name, "c");
  assert.equal(suggestSkills("", count)[0].name, "c++");
  assert.equal(suggestSkills("", count).length, 5);
});
