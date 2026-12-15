import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, FileText } from "lucide-react";
import { HeroPortrait } from "@/components/hero-portrait";
import { Metrics } from "@/components/metrics";
import { ProjectGrid } from "@/components/project-grid";
import { ReviewPreview } from "@/components/review-section";
import { UPWORK_URL } from "@/data/links";

const hasPortrait = existsSync(join(process.cwd(), "public", "portrait.jpg"));

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/abdulbasit-abubakar-32a1a33b7" },
  { label: "Fiverr", href: "https://fiverr.com/sohmad_expert" },
  { label: "Upwork", href: UPWORK_URL },
  { label: "Instagram", href: "https://instagram.com/mystiqueabdulbasit" },
  { label: "X · @brandcorex", href: "https://x.com/brandcorex" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <span className="eyebrow">Digital brand design · Executive career strategy</span>
            <h1 className="display">
              Engineering High-Converting Digital Storefronts and Executive Career Dossiers That Command Attention.
            </h1>
            <p className="hero-intro">
              My name is Abubakar Abdulbasit. I am a Civil Engineering graduate, digital brand designer, and executive resume strategist driven by a simple conviction: real capability should never be overlooked because of poor presentation.
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="/work">
                Explore selected work <ArrowRight size={15} />
              </Link>
              <Link className="text-link" href="/about">
                The person behind the practice <ArrowDown size={14} />
              </Link>
            </div>
            <div className="social-proof">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                  {link.label} <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
          <HeroPortrait hasPortrait={hasPortrait} />
        </div>
      </section>

      <Metrics />

      <section className="section-space service-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Two disciplines · One standard</span>
              <h2 className="display">Built to move you forward.</h2>
            </div>
            <p className="muted">Distinct practices, connected by a belief that presentation should honor the quality of what is behind it.</p>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <BriefcaseBusiness className="service-icon" size={22} strokeWidth={1.4} />
              <span className="service-number">01 / Digital studio</span>
              <h3 className="display">Web &amp; E-Commerce Studio</h3>
              <p>Brand-led websites and storefronts that make the value of your business clear, credible, and easy to act on.</p>
              <ul>
                <li>Brand and storefront design</li>
                <li>Shopify, WordPress &amp; Next.js</li>
                <li>Conversion &amp; technical SEO</li>
              </ul>
              <Link className="service-link" href="/work">View digital work <ArrowRight size={14} /></Link>
            </article>
            <article className="service-card">
              <FileText className="service-icon" size={22} strokeWidth={1.4} />
              <span className="service-number">02 / Career practice</span>
              <h3 className="display">Executive CV &amp; LinkedIn Practice</h3>
              <p>Career dossiers that turn your experience into a focused, evidence-led case for the opportunity ahead.</p>
              <ul>
                <li>Executive resume strategy</li>
                <li>ATS-aware positioning</li>
                <li>LinkedIn profile optimization</li>
              </ul>
              <Link className="service-link" href="/work">Explore career cases <ArrowRight size={14} /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section-space featured-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A selection of recent work</span>
              <h2 className="display">Considered from first click to last detail.</h2>
            </div>
            <Link className="text-link" href="/work">All selected work <ArrowUpRight size={14} /></Link>
          </div>
          <ProjectGrid featured />
        </div>
      </section>

      <section className="section-space endorsements-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Client endorsements</span>
              <h2 className="display">Good work, in good company.</h2>
            </div>
            <p className="muted">
              A few notes from people who trusted me with their next step.
            </p>
          </div>
          <ReviewPreview />
        </div>
      </section>

      <section className="social-section">
        <div className="shell social-section-inner">
          <div>
            <span className="eyebrow">Find me elsewhere</span>
            <h2 className="display">Let’s make something matter.</h2>
          </div>
          <div className="social-link-list">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
