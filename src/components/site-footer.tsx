import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" aria-label="Renxt home"><Image src="/brand/logo-primary.svg" alt="Renxt" width={150} height={38} /></Link>
            <p>Know the asset. Understand the interest.</p>
            <p className="site-footer__small">Explore property opportunities and review the information available for each listing. This website preview is not connected to live inventory or investment services.</p>
          </div>
          <nav className="site-footer__links" aria-label="Footer navigation">
            <div><span className="footer-label">Explore</span><Link href="/properties">Properties</Link><Link href="/how-it-works">How it works</Link><Link href="/investment-model">Investment model</Link></div>
            <div><span className="footer-label">Review</span><Link href="/trust">Trust and review</Link><Link href="/faqs">FAQs</Link><Link href="/contact">Contact</Link></div>
            <div><span className="footer-label">Property owners</span><Link href="/list-your-property">List your property</Link></div>
            <div><span className="footer-label">Legal</span><Link href="/legal/terms">Terms</Link><Link href="/legal/privacy">Privacy</Link><Link href="/legal/risk-disclosure">Risk disclosure</Link></div>
          </nav>
        </div>
        <div className="site-footer__bottom"><span>© {new Date().getFullYear()} Renxt</span><span>Review the relevant property information and documents before making a decision.</span></div>
      </Container>
    </footer>
  );
}
