import type { Metadata } from "next";
import { ArrowDownRight } from "lucide-react";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { Toolstack } from "@/components/toolstack";

export const metadata: Metadata = {
  title: "About",
  description: "The story, principles, and disciplines behind Abdulbasit Abubakar's independent design and career strategy practice.",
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
          <h1 className="display">The work should speak clearly.<br /><em>The person should, too.</em></h1>
          <p className="about-lede">An engineer by training. A designer by practice. A strategist by lived experience.</p>
          <a className="scroll-cue" href="#story"><ArrowDownRight size={15} /> Read my story</a>
        </div>
      </section>

      <section className="story-section section-space" id="story">
        <div className="shell story-layout">
          <aside className="story-aside">
            <span className="eyebrow">A note in my own words</span>
            <p className="display">Why this work<br />matters to me.</p>
          </aside>
          <div className="biography">
            <p>I am Abubakar Abdulbasit — a Civil Engineering graduate, digital brand designer, and executive resume strategist driven by a simple conviction: real capability should never be overlooked because of poor presentation.</p>
            <p>My path into digital design began out of necessity. Turning to freelancing on Fiverr to build financial independence, I quickly became obsessed with the craft of problem-solving — taking an abstract business idea, applying engineering structure, and shaping it into a high-converting digital storefront that earns trust and drives revenue.</p>
            <p>Along the way, I discovered a second, deeply personal calling. Earlier in my career, I was rejected from an opportunity I genuinely wanted — not because I lacked the work ethic or skill, but because I relied on a generic, AI-generated resume that failed to communicate my real value. Watching capable professionals face silence when they are betting everything on hope is a helplessness I never want anyone else to experience.</p>
            <p>That moment pushed me to master the architecture of executive resume strategy and LinkedIn positioning. Today, I combine technical execution in HTML, CSS, JavaScript, Next.js, JSON, Framer, and Shopify with conversion rate optimization (CRO) and sharp career storytelling — helping founders launch authoritative brands and helping professionals across engineering, healthcare, cybersecurity, and leadership step into rooms they belong in.</p>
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
