import { useState } from "react";
import { cn } from "@/lib/utils";
import { SKILL_ICONS } from "./SkillIcons";

const skills = [
  // Frontend
  { name: "React", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS3", category: "frontend" },
  { name: "Vite", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Zustand", category: "frontend" },
  { name: "Bootstrap", category: "frontend" },

  // Backend
  { name: "NestJS", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "Express", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "Flask", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "WebSocket", category: "backend" },
  { name: "JWT Authentication", category: "backend" },
  { name: "Claude API", category: "backend" },
  { name: "OpenAI API", category: "backend" },

  // Databases
  { name: "MongoDB", category: "databases" },
  { name: "MySQL", category: "databases" },

  // Tools
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Jest", category: "tools" },
  { name: "Playwright", category: "tools" },
];

const categories = ["all", "frontend", "backend", "databases", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          The stack I build with day to day — from React interfaces through to
          NestJS and Python services, AI models, and the databases behind them.
        </p>

        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-5 py-2 rounded-full border text-sm font-medium capitalize transition-colors duration-300",
                  isActive
                    ? "bg-primary border-primary text-primary-foreground shadow-[0_0_14px_hsl(var(--primary)/0.35)]"
                    : "bg-secondary/70 border-border text-foreground hover:border-primary/60"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredSkills.map((skill) => {
            const Icon = SKILL_ICONS[skill.name];
            return (
              <div
                key={skill.name}
                className="flex flex-col items-center justify-center gap-3 p-5 rounded-xl bg-card border border-border text-primary transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg"
              >
                {Icon && <Icon className="h-9 w-9" aria-hidden="true" />}
                <span className="text-sm font-medium text-center text-foreground">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
