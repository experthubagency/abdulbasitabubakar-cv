const tools = [
  "HTML", "CSS", "JavaScript", "Next.js", "JSON", "Framer", "Shopify",
  "WordPress", "CRO", "Technical SEO", "Schema / JSON-LD Markup",
  "ATS Resume Strategy", "LinkedIn Optimization",
];

export function Toolstack() {
  return (
    <div className="toolstack-grid">
      {tools.map((tool, index) => (
        <div className="toolstack-item" key={tool}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{tool}</strong>
        </div>
      ))}
    </div>
  );
}
