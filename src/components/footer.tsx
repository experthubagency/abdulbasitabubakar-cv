import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div>
          <span className="eyebrow">Good work starts with a conversation</span>
          <h2 className="display footer-heading">Make your next move count.</h2>
        </div>
        <Link className="button-primary" href="/contact">
          Get in touch <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="shell footer-bottom">
        <Link href="/" className="footer-wordmark">Abdulbasit Abubakar</Link>
        <span>Independent practice · Working worldwide</span>
        <a
          className="footer-x-link"
          href="https://x.com/brandcorex"
          rel="noopener noreferrer"
          target="_blank"
        >
          X · @brandcorex <ArrowUpRight size={12} />
        </a>
        <div className="footer-legal">
          <Link href="/privacy-policy">Privacy</Link>
          <span>© {new Date().getFullYear()} Abdulbasit Abubakar</span>
        </div>
      </div>
    </footer>
  );
}
