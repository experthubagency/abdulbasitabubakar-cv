"use client";

import { useState } from "react";

export function ResumeComparison() {
  const [position, setPosition] = useState(52);

  return (
    <section className="comparison-section" aria-labelledby="comparison-title">
      <div className="comparison-heading">
        <span className="eyebrow">The difference is the story</span>
        <h2 id="comparison-title" className="display">From overlooked to unmistakable.</h2>
        <p className="muted">Drag the divider to compare a generic resume with executive impact positioning.</p>
      </div>
      <div className="comparison" style={{ "--split": `${position}%` } as React.CSSProperties}>
        <div className="resume-panel resume-before">
          <span className="resume-label">Before · Generic AI resume</span>
          <div className="resume-paper">
            <div className="resume-placeholder-name">Experienced Professional</div>
            <div className="resume-placeholder-role">Seeking a challenging opportunity</div>
            <div className="resume-rule" />
            <strong>Professional Summary</strong>
            <p>Hardworking and motivated professional with experience in multiple areas. A team player with excellent communication skills.</p>
            <strong>Skills</strong>
            <p>Leadership · Communication · Microsoft Office · Problem solving</p>
            <strong>Experience</strong>
            <p>Responsible for daily tasks and supporting the team to achieve goals.</p>
          </div>
        </div>
        <div className="resume-panel resume-after">
          <span className="resume-label">After · Executive impact positioning</span>
          <div className="resume-paper">
            <div className="resume-name">A. PROFESSIONAL</div>
            <div className="resume-placeholder-role">ENGINEERING LEADER · OPERATIONS STRATEGY</div>
            <div className="resume-rule" />
            <strong>Leadership profile</strong>
            <p>Builds resilient operations and high-performing teams across complex, regulated environments.</p>
            <strong>Selected impact</strong>
            <p>01 / Reframed a fragmented delivery model into a measurable operating system.<br />02 / Developed cross-functional talent for sustained execution.</p>
            <strong>Expertise</strong>
            <p>Operational strategy · Risk governance · Team development · Transformation</p>
          </div>
        </div>
        <div className="comparison-divider" aria-hidden="true" />
        <input
          aria-label="Adjust before and after comparison"
          className="comparison-range"
          type="range"
          min="15"
          max="85"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
    </section>
  );
}
