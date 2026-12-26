export interface Skill {
  name: string;
  icon: string;
  aliases?: string[];
}

export const skillGroups: {
  title: string;
  skills: Skill[];
}[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: "python", aliases: ["py"] },
      { name: "Java", icon: "java" },
      {
        name: "C++",
        icon: "cplusplus",
        aliases: ["cpp", "cplusplus", "c plus plus"],
      },
      { name: "C", icon: "c" },
      { name: "TypeScript", icon: "typescript", aliases: ["ts"] },
      { name: "JavaScript", icon: "javascript", aliases: ["js"] },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: "react", aliases: ["react.js", "reactjs"] },
      { name: "Vite", icon: "vite" },
      { name: "Next.js", icon: "nextjs", aliases: ["next", "nextjs"] },
      {
        name: "TanStack Query",
        icon: "query",
        aliases: ["react query", "react-query", "tanstackquery"],
      },
      { name: "Zustand", icon: "zustand" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS Modules", icon: "css3" },
      {
        name: "Tailwind CSS",
        icon: "tailwindcss",
        aliases: ["tailwind", "tailwindcss"],
      },
      {
        name: "Material UI",
        icon: "materialui",
        aliases: ["mui", "material-ui"],
      },
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Node.js", icon: "nodejs", aliases: ["node", "nodejs"] },
      {
        name: "Express",
        icon: "express",
        aliases: ["expressjs", "express.js"],
      },
      { name: "REST API", icon: "rest", aliases: ["rest"] },
      {
        name: "PostgreSQL",
        icon: "postgresql",
        aliases: ["pg", "postgres", "psql"],
      },
      { name: "Redis", icon: "redis" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb", aliases: ["mongo"] },
      { name: "Firebase", icon: "firebase" },
      { name: "Supabase", icon: "supabase" },
      { name: "Drizzle ORM", icon: "drizzle", aliases: ["drizzle"] },
      {
        name: "Cloudflare R2",
        icon: "cloudflare-r2",
        aliases: ["r2", "cf r2"],
      },
      { name: "BullMQ", icon: "bullmq" },
    ],
  },
  {
    title: "AI & Data",
    skills: [
      {
        name: "scikit-learn",
        icon: "scikitlearn",
        aliases: ["sklearn", "scikit learn", "scikitlearn"],
      },
      { name: "pandas", icon: "pandas", aliases: ["pd"] },
      { name: "NumPy", icon: "numpy", aliases: ["np"] },
      { name: "Jupyter", icon: "jupyter" },
      { name: "Matplotlib", icon: "matplotlib", aliases: ["plt", "mpl"] },
    ],
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "Git", icon: "git" },
      {
        name: "GitHub Actions",
        icon: "githubactions",
        aliases: ["gha", "gh actions"],
      },
      { name: "Postman", icon: "postman" },
      { name: "Jest", icon: "jest" },
      { name: "Sentry", icon: "sentry" },
    ],
  },
];

const skillAliases = new Map<string, string>();
for (const group of skillGroups) {
  for (const skill of group.skills) {
    for (const alias of skill.aliases ?? []) {
      skillAliases.set(alias, skill.name.toLowerCase());
    }
  }
}

// Project stacks use HTML for the HTML5 skill.
skillAliases.set("html5", "html");

export function resolveSkillQuery(query: string) {
  const key = query.trim().toLowerCase();
  return skillAliases.get(key) ?? key;
}

export const spokenLanguages = [
  { name: "English", level: "Proficient" },
  { name: "Mandarin", level: "Proficient" },
  { name: "Burmese", level: "Native" },
];
