import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveSkillQuery } from "../src/data/skills.ts";

test("skill aliases resolve to the same search as full names", () => {
  for (const [alias, name] of [
    ["ts", "TypeScript"],
    ["TS", "TypeScript"],
    ["Js", "JavaScript"],
    ["py", "Python"],
    ["cpp", "C++"],
    ["React Query", "TanStack Query"],
    ["nextjs", "Next.js"],
    ["pg", "PostgreSQL"],
    ["sklearn", "scikit-learn"],
    ["HTML5", "HTML"],
  ]) {
    assert.equal(resolveSkillQuery(alias), resolveSkillQuery(name), alias);
  }
});

test("only whole aliases expand, leaving topic searches intact", () => {
  for (const term of ["", "graphs", "projects", "python tools", "c", "c++"]) {
    assert.equal(resolveSkillQuery(term), term);
  }
});
