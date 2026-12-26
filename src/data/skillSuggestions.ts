import { resolveSkillQuery, skillGroups } from "./skills.ts";

const skills = skillGroups.flatMap(({ skills }) => skills);

export function suggestSkills(
  query: string,
  countProjects: (term: string) => number,
) {
  const prefix = query.trim().toLowerCase();
  const exact = resolveSkillQuery(prefix);
  return skills
    .filter(
      ({ name, aliases }) =>
        name.toLowerCase().startsWith(prefix) ||
        aliases?.some((alias) => alias.startsWith(prefix)),
    )
    .map(({ name }) => ({
      name: name.toLowerCase(),
      count: countProjects(name.toLowerCase()),
    }))
    .sort(
      (a, b) =>
        Number(b.name === exact) - Number(a.name === exact) ||
        b.count - a.count,
    )
    .slice(0, 5);
}
