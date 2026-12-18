"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const milestones = [
  {
    year: "The beginning",
    title: "An engineer’s way of seeing",
    copy: "Civil Engineering taught me to see how individual decisions combine into systems—and how thoughtful structure turns an idea into something that works.",
  },
  {
    year: "A first practice",
    title: "Building independence on Fiverr",
    copy: "Freelancing became a hands-on education in problem-solving: understand the brief, earn trust, and shape a business idea into a useful digital storefront.",
  },
  {
    year: "A personal turning point",
    title: "When a resume failed to tell the truth",
    copy: "A generic AI-generated resume obscured my own value. That experience became the reason I care deeply about making professional capability visible.",
  },
  {
    year: "Today",
    title: "Designing for the next opportunity",
    copy: "I bring technical execution, conversion thinking, and career storytelling together for founders and professionals ready for their next chapter.",
  },
];

export function MilestoneTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="timeline">
      {milestones.map((milestone, index) => {
        const active = activeIndex === index;
        const detailId = `milestone-detail-${index}`;

        return (
          <motion.article
            className={`timeline-item${active ? " is-active" : ""}`}
            key={milestone.year}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: index * 0.07 }}
          >
            <button
              className="timeline-marker"
              type="button"
              aria-label={`${milestone.year}: ${milestone.title}`}
              aria-expanded={active}
              aria-controls={detailId}
              onClick={() => setActiveIndex(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
            <span className="timeline-year">{milestone.year}</span>
            <div className="timeline-content">
              <button
                className="timeline-title"
                type="button"
                aria-expanded={active}
                aria-controls={detailId}
                onClick={() => setActiveIndex(index)}
              >
                {milestone.title}
              </button>
              <p id={detailId} hidden={!active}>{milestone.copy}</p>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
