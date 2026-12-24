import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer className="site-footer mint-site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" aria-label="Renxt home"><Image src="/brand/logo-primary.svg" alt="Renxt" width={142} height={38} /></Link>
            <p>Know the asset. Understand the interest.</p>
            <p className="site-footer__small">Explore property opportunities represented through digital tokens. Review the terms and risks of each opportunity before making an investment decision.</p>
          </div>
          <nav className="site-footer__links" aria-label="Footer navigation">
            <div><span className="footer-label">Explore</span><Link href="/properties">Properties</Link><Link href="/how-it-works">How it works</Link><Link href="/investment-model">Tokenization</Link></div>
            <div><span className="footer-label">Your account</span><Link href="/login">Log in</Link><Link href="/register">Create account</Link><Link href="/faqs">FAQs</Link></div>
            <div><span className="footer-label">Renxt</span><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/list-your-property">List your property</Link></div>
            <div><span className="footer-label">Legal</span><Link href="/legal/terms">Terms</Link><Link href="/legal/privacy">Privacy</Link><Link href="/legal/risk-disclosure">Risk disclosure</Link></div>
          </nav>
        </div>
        <div className="mint-footer-disclaimer">Property investment involves risk. Property values and income can fall, and you may not get back the amount invested. Review the relevant offering documents and risk disclosures before investing.</div>
        <div className="site-footer__bottom"><span>© {new Date().getFullYear()} Renxt</span><span>Know the asset. Understand the interest.</span></div>
      </Container>
    </footer>
  );
}
