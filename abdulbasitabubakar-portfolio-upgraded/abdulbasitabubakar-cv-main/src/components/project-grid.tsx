"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/data/projects";

type Filter = "all" | ProjectCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "web", label: "Digital & E-commerce" },
  { value: "career", label: "Career positioning" },
];

export function ProjectGrid({ featured = false }: { featured?: boolean }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shownProjects = useMemo(() => {
    const filtered = projects.filter((project) => filter === "all" || project.category === filter);
    return featured ? filtered.slice(0, 4) : filtered;
  }, [featured, filter]);

  return (
    <>
      {!featured && (
        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              className={`filter-button${filter === item.value ? " active" : ""}`}
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
              <span>{item.value === "all" ? projects.length : projects.filter((p) => p.category === item.value).length}</span>
            </button>
          ))}
        </div>
      )}
      <div className={`project-grid${featured ? " project-grid-featured" : ""}`}>
        {shownProjects.map((project, index) => {
          const card = (
            <motion.article
              className={`project-card project-card-${project.category}`}
              key={project.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
            >
              <div className={`project-art art-${(index % 6) + 1}`}>
                <span className="art-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="art-status">{project.projectType ?? "Selected work"}</span>
                <span className="art-title display">{project.title}</span>
                <span className="art-label">{project.discipline}</span>
                <span className="art-result">{project.result}</span>
              </div>
              <div className="project-copy">
                <div>
                  <span className="project-discipline">{project.projectType ?? project.discipline}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                {project.href ? (
                  <span className="project-link" aria-label={`Visit ${project.title}`}>
                    <ArrowUpRight size={16} />
                  </span>
                ) : (
                  <span className="project-link" aria-label="Confidential case study">
                    <LockKeyhole size={15} />
                  </span>
                )}
              </div>
            </motion.article>
          );
          return project.href ? (
            <a className="project-card-link" href={project.href} key={project.title} target="_blank" rel="noreferrer">
              {card}
            </a>
          ) : (
            <div key={project.title}>{card}</div>
          );
        })}
      </div>
    </>
  );
}
