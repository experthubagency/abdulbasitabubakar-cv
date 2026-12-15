"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "500+", label: "LinkedIn network" },
  { value: "Multi-industry", label: "Web & CV deliverables" },
  { value: "48 to 72 hours", label: "Executive turnaround" },
  { value: "Worldwide", label: "Client reach" },
];

export function Metrics() {
  return (
    <div className="metrics-strip">
      <div className="shell metrics-grid">
        {metrics.map((metric, index) => (
          <motion.div
            className="metric-item"
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
