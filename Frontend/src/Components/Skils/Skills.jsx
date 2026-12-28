import React from "react";
import { usePortfolio } from "../../context/PortfolioContext.jsx";
import { getSkillIcon } from "../../utils/skillIcons.jsx";
import Reveal from "../Reveal.jsx";

const capabilityTags = [
  "React.js & TypeScript",
  "Node.js & Express.js",
  "Python, Django & FastAPI",
  "MongoDB & PostgreSQL",
  "REST API integration",
  "JWT Authentication",
  "CI/CD & GitHub Actions",
  "Docker & AWS EC2/S3",
  "Linux, Nginx & PM2",
  "Asynchronous Workflows",
  "Queue Systems & Redis",
  "Webhooks",
  "Git & version control",
  "Responsive interfaces",
];

const fallbackTools = [
  { name: "React.js", iconKey: "react", color: "text-sky-500" },
  { name: "TypeScript", iconKey: "typescript", color: "text-blue-600" },
  { name: "JavaScript", iconKey: "javascript", color: "text-yellow-500" },
  { name: "Tailwind CSS", iconKey: "tailwind", color: "text-cyan-500" },
  { name: "Redux", iconKey: "redux", color: "text-purple-600" },
  { name: "Node.js", iconKey: "nodejs", color: "text-emerald-600" },
  { name: "Express.js", iconKey: "express", color: "text-[#1C1917]" },
  { name: "Python", iconKey: "python", color: "text-amber-500" },
  { name: "Django", iconKey: "django", color: "text-emerald-700" },
  { name: "FastAPI", iconKey: "fastapi", color: "text-teal-600" },
  { name: "PostgreSQL", iconKey: "postgresql", color: "text-blue-700" },
  { name: "MongoDB", iconKey: "mongodb", color: "text-green-600" },
  { name: "Docker", iconKey: "docker", color: "text-blue-600" },
  { name: "Nginx", iconKey: "nginx", color: "text-green-700" },
  { name: "GitHub", iconKey: "github", color: "text-[#1C1917]" },
  { name: "GitHub Actions", iconKey: "githubactions", color: "text-rose-600" },
  { name: "Jenkins", iconKey: "jenkins", color: "text-red-600" },
  { name: "AWS EC2/S3", iconKey: "aws", color: "text-orange-500" },
  { name: "Redis", iconKey: "redis", color: "text-red-600" },
  { name: "Linux", iconKey: "linux", color: "text-amber-700" },
];

const extractIconColor = (colorClass = "") => {
  const match = colorClass.split(" ").find((cls) => cls.startsWith("text-"));
  return match || "text-[#292524]";
};

const Skills = () => {
  const { data } = usePortfolio();

  const toolIcons = data?.skills?.length
    ? data.skills.map((s) => ({
        name: s.name,
        icon: getSkillIcon(s.iconKey),
        color: extractIconColor(s.colorClass),
      }))
    : fallbackTools.map((s) => ({
        name: s.name,
        icon: getSkillIcon(s.iconKey),
        color: s.color,
      }));

  return (
    <section id="skills" className="bg-[#FAF6F0] px-5 py-12">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-editorial text-4xl font-normal tracking-tight text-[#1C1917]">
            Skills
          </h2>
        </Reveal>

        <Reveal delay={90} className="mt-7">
          <div className="flex flex-wrap gap-2.5">
            {capabilityTags.map((tag) => (
              <span
                key={tag}
                className="bg-[#EFECE6] px-3.5 py-2 text-sm text-[#292524] transition hover:bg-[#E5DFD5]"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-8 text-sm text-[#57534E]">Technologies &amp; tools:</p>

          <div className="mt-4 flex flex-wrap items-center gap-5">
            {toolIcons.map((tool) => (
              <span
                key={tool.name}
                title={tool.name}
                aria-label={tool.name}
                className={`text-3xl transition-transform hover:scale-110 ${tool.color}`}
              >
                {tool.icon}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
