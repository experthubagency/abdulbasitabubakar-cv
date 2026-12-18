import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowDownRight } from "lucide-react";
import { PortraitImage } from "@/components/hero-portrait";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { Toolstack } from "@/components/toolstack";

const hasPortrait = existsSync(join(process.cwd(), "public", "portrait.jpg"));

export const metadata: Metadata = {
  title: "About",
  description: "The thinking, background and working principles behind Abdulbasit Abubakar’s independent digital practice.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "https://abdulbasitabubakar.cv/about",
    title: "About Abdulbasit Abubakar",
    description: "The story and principles behind an independent design and career strategy practice.",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="shell about-hero-inner">
          <span className="eyebrow">About the practice</span>
          <h1 className="display">A practical mind.<br /><em>A considered approach.</em></h1>
          <p className="about-lede">Civil Engineering graduate. Digital designer. Independent practitioner.</p>
          <a className="scroll-cue" href="#story"><ArrowDownRight size={15} /> Read my story</a>
        </div>
      </section>

      <section className="story-section section-space" id="story">
        <div className="shell story-layout">
          <aside className="story-aside">
            <span className="eyebrow">A note in my own words</span>
            <p className="display">Why this work<br />matters to me.</p>
          </aside>
          <figure className="about-portrait">
            <div className="about-portrait-frame">
              <PortraitImage hasPortrait={hasPortrait} sizes="(max-width: 700px) 85vw, 28vw" />
            </div>
            <figcaption>Abdulbasit Abubakar · Digital Designer &amp; E-commerce Specialist</figcaption>
          </figure>
          <div className="biography">
            <p>I am Abdulbasit Abubakar, a Civil Engineering graduate working across digital design, e-commerce and executive career positioning. My work is guided by a simple conviction: great potential should never be overlooked because of poor presentation.</p>
            <p>My path into digital design started out of necessity. When I turned to freelancing on Fiverr to build financial independence, I expected a way to earn a living. What I found instead was an obsession with problem solving. I fell in love with taking an abstract business idea, applying the structural discipline I learned in engineering, and shaping it into a clear, high-converting digital storefront that earns trust and drives revenue.</p>
            <p>Along the way, I discovered a second calling that became deeply personal. Earlier in my career, I was rejected from an opportunity I genuinely wanted. It was not because I lacked the work ethic or the skill, but because I relied on a generic, AI-generated resume that failed to communicate my real value. Watching capable professionals face silence when they are betting everything on hope is a helplessness I never want anyone else to experience, not even a stranger.</p>
            <p>That moment pushed me to master the architecture of executive resume strategy and LinkedIn positioning. Today, I combine technical execution across HTML, CSS, JavaScript, Next.js, JSON, Framer, and Shopify with conversion strategy and sharp career storytelling. I have worked on brand websites and digital storefronts, and supported professionals in communicating their experience across fields including healthcare, cybersecurity, engineering and corporate leadership.</p>
            <p>Whether I am building a flagship e-commerce store or structuring an executive career dossier from scratch, my goal remains the same: to create work with lasting structure, clarity, and measurable impact.</p>
          </div>
        </div>
      </section>

      <section className="timeline-section section-space">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A few defining moments</span>
              <h2 className="display">How the practice took shape.</h2>
            </div>
          </div>
          <MilestoneTimeline />
        </div>
      </section>

      <section className="toolstack-section section-space">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A considered toolkit</span>
              <h2 className="display">Tools in service of the work.</h2>
            </div>
            <p className="muted">Technology and strategy are most useful when they make a clear difference to the result.</p>
          </div>
          <Toolstack />
        </div>
      </section>
    </>
  );
}
