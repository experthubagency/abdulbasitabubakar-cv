"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { referenceItems, type ReferenceCategory } from "@/data/references";

type Filter = "all" | ReferenceCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All references" },
  { value: "web", label: "Web Design" },
  { value: "ecommerce", label: "E-Commerce CRO" },
  { value: "career", label: "Executive Resume Writing" },
];

export function ReferenceFilters() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = useMemo(
    () => referenceItems.filter((item) => filter === "all" || item.category === filter),
    [filter],
  );

  return (
    <>
      <div className="filter-row reference-filters" role="group" aria-label="Filter references">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item.value}
            className={`filter-button${filter === item.value ? " active" : ""}`}
            key={item.value}
            onClick={() => setFilter(item.value)}
            type="button"
          >
            {item.label}
            <span>{item.value === "all" ? referenceItems.length : referenceItems.filter((ref) => ref.category === item.value).length}</span>
          </button>
        ))}
      </div>
      <div className="reference-grid" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {visible.map((item, index) => (
            <motion.article
              animate={{ opacity: 1, y: 0 }}
              className="reference-card"
              exit={{ opacity: 0, y: 8 }}
              initial={{ opacity: 0, y: 12 }}
              key={item.title}
              layout
              transition={{ duration: 0.2, delay: index * 0.035 }}
            >
              <span className="reference-category">{item.categoryLabel}</span>
              <h2 className="display">{item.title}</h2>
              <p className="reference-context">{item.context}</p>
              <p className="reference-outcome">{item.outcome}</p>
              <span className="reference-evidence">{item.evidence}</span>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
