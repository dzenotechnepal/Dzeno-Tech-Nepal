/**
 * Technology capabilities shown on the homepage and service pages.
 * PLACEHOLDER: confirm this list with the engineering team — only show
 * technologies the team can confidently deliver in production.
 */
export const techGroups = [
  { name: "Frontend", items: ["React", "Next.js", "Vue.js", "TypeScript"] },
  { name: "Backend", items: ["Node.js", "Python", "Java", ".NET", "PHP"] },
  { name: "Mobile", items: ["React Native", "Flutter"] },
  {
    name: "AI",
    items: ["OpenAI APIs", "LLM integrations", "LangChain", "Vector databases", "RAG pipelines"],
  },
  {
    name: "Cloud and DevOps",
    items: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "CI/CD"],
  },
  { name: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
] as const;
