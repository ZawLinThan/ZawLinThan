export interface Skill {
  name: string;
  icon: string;
}

export const skillGroups: {
  title: string;
  skills: Skill[];
}[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "C++", icon: "cplusplus" },
      { name: "C", icon: "c" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: "react" },
      { name: "Vite", icon: "vite" },
      { name: "Next.js", icon: "nextjs" },
      { name: "TanStack Query", icon: "query" },
      { name: "Zustand", icon: "zustand" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS Modules", icon: "css3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Material UI", icon: "materialui" },
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "REST API", icon: "rest" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Redis", icon: "redis" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Firebase", icon: "firebase" },
      { name: "Supabase", icon: "supabase" },
      { name: "Drizzle ORM", icon: "drizzle" },
      { name: "Cloudflare R2", icon: "cloudflare-r2" },
      { name: "BullMQ", icon: "bullmq" },
    ],
  },
  {
    title: "AI & Data",
    skills: [
      { name: "scikit-learn", icon: "scikitlearn" },
      { name: "pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "Jupyter", icon: "jupyter" },
      { name: "Matplotlib", icon: "matplotlib" },
    ],
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Postman", icon: "postman" },
      { name: "Jest", icon: "jest" },
      { name: "Sentry", icon: "sentry" },
    ],
  },
];

export const spokenLanguages = [
  { name: "English", level: "Proficient" },
  { name: "Mandarin", level: "Proficient" },
  { name: "Burmese", level: "Native" },
];
