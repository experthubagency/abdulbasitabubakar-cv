import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Layers3, ShoppingBag, Sparkles } from "lucide-react";
import { ProjectGrid } from "@/components/project-grid";

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/abdulbasit-abubakar-32a1a33b7" },
  { label: "Fiverr", href: "https://fiverr.com/sohmad_expert" },
  { label: "Instagram", href: "https://instagram.com/mystiqueabdulbasit" },
  { label: "X", href: "https://x.com/brandcorex" },
];

const capabilities = [
  { icon: ShoppingBag, number: "01", title: "E-commerce experiences", copy: "Shopify storefronts, product pages and customer journeys designed to make buying feel intuitive." },
  { icon: Layers3, number: "02", title: "Websites & digital products", copy: "Responsive websites and product interfaces that give ambitious ideas a clear, credible digital home." },
  { icon: Sparkles, number: "03", title: "Brand direction & UX", copy: "Visual systems, structure and conversion thinking that help the right details stand out." },
];

const process = [
  ["01", "Understand", "The business, the audience, the friction and what success should look like."],
  ["02", "Shape", "The message, information architecture and visual direction before production begins."],
  ["03", "Build", "A considered, responsive experience with the details connected and working."],
  ["04", "Refine", "Review the result, remove friction and prepare the experience for launch."],
];

export default function HomePage() {
  return (
    <>
      <section className="studio-hero">
        <div className="shell studio-hero-top">
          <div className="studio-hero-copy">
            <span className="eyebrow">Independent digital practice <i /> Remote · Worldwide</span>
            <h1 className="display">Digital experiences <em>with a sharper</em> point of view.</h1>
            <p className="studio-hero-lede">I help ambitious brands turn their value into clear, considered digital experiences — from the first impression to the moment a customer takes action.</p>
            <div className="hero-actions">
              <Link className="button-primary" href="/work">Explore selected work <ArrowUpRight size={15} /></Link>
              <Link className="text-link" href="/contact">Discuss a project <ArrowDownRight size={15} /></Link>
            </div>
          </div>
          <div className="hero-artwork" aria-label="Digital practice disciplines">
            <div className="hero-artwork-grid" />
            <div className="hero-artwork-orbit orbit-one" />
            <div className="hero-artwork-orbit orbit-two" />
            <div className="hero-artwork-core"><span>AA</span><small>Digital<br />practice</small></div>
            <span className="hero-artwork-label label-top">STRATEGY / 001</span>
            <span className="hero-artwork-label label-bottom">DESIGN · BUILD · REFINE</span>
            <span className="hero-artwork-index">01—04</span>
          </div>
        </div>
        <div className="shell hero-bottomline">
          <span>Shopify & e-commerce</span><span>Web design & development</span><span>Brand experience</span><span>Conversion-led UX</span>
        </div>
      </section>

      <section className="intro-band section-space">
        <div className="shell intro-band-grid">
          <span className="eyebrow">The point of view</span>
          <div>
            <h2 className="display">Great potential should never be overlooked because of poor presentation.</h2>
            <p>Good work deserves more than a polished surface. It needs structure, clarity and a reason for people to believe in it. That is the standard I bring to every build.</p>
          </div>
        </div>
      </section>

      <section className="section-space capability-section">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">What I bring to the table</span><h2 className="display">Built around the things<br /><em>that move business forward.</em></h2></div>
            <p className="muted">One independent practice, with digital and e-commerce work at its centre.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map(({ icon: Icon, number, title, copy }) => (
              <article className="capability-card" key={number}>
                <div className="capability-card-top"><span>{number} / CAPABILITY</span><Icon size={21} strokeWidth={1.5} /></div>
                <h3 className="display">{title}</h3><p>{copy}</p>
                <span className="capability-rule" />
              </article>
            ))}
          </div>
          <div className="secondary-practice">
            <div><span className="eyebrow">A separate specialist practice</span><h3 className="display">Executive CV & career positioning</h3></div>
            <p>For professionals who need their experience communicated with the same care: executive resumes, LinkedIn positioning and career dossiers.</p>
            <Link className="text-link" href="/packages">Explore career services <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>

      <section className="section-space selected-work-section">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">Selected work / 01—12</span><h2 className="display">A few things brought<br /><em>from idea to experience.</em></h2></div>
            <Link className="text-link" href="/work">View all projects <ArrowUpRight size={14} /></Link>
          </div>
          <ProjectGrid featured />
        </div>
      </section>

      <section className="section-space approach-section">
        <div className="shell approach-layout">
          <div className="approach-intro"><span className="eyebrow">A clear way of working</span><h2 className="display">Thoughtful by design.<br /><em>Practical by nature.</em></h2><p>Every project has its own context. The process stays deliberate, collaborative and focused on the outcome.</p></div>
          <div className="approach-list">
            {process.map(([number, title, copy]) => <article className="approach-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><Check size={16} /></article>)}
          </div>
        </div>
      </section>

      <section className="about-preview-section section-space">
        <div className="shell about-preview-grid">
          <div className="about-preview-mark"><span>AA</span><small>Independent<br />by design</small></div>
          <div className="about-preview-copy"><span className="eyebrow">A little about the person behind the work</span><h2 className="display">Engineering taught me to think in systems. Design taught me to make them matter.</h2><p>I am a Civil Engineering graduate working across digital design, e-commerce and career positioning. I bring a practical, detail-conscious approach to turning complex ideas into clear experiences.</p><Link className="text-link" href="/about">More about my approach <ArrowUpRight size={14} /></Link></div>
        </div>
      </section>

      <section className="social-section">
        <div className="shell social-section-inner"><div><span className="eyebrow">Have something in mind?</span><h2 className="display">Let's make it<br /><em>worth noticing.</em></h2><p>Remote · Worldwide · Available for selected projects</p><Link className="button-primary" href="/contact">Start a conversation <ArrowRight size={15} /></Link></div><div className="social-link-list">{socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={15} /></a>)}</div></div>
      </section>
    </>
  );
}
