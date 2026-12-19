import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" aria-label="Renxt home">
              <Image src="/brand/logo-primary.svg" alt="Renxt" width={150} height={38} />
            </Link>
            <p>Know the asset. Understand the interest.</p>
            <p className="site-footer__small">
              A property marketplace preview. Live inventory, account services
              and transaction lookup are not connected.
            </p>
          </div>
          <nav className="site-footer__links" aria-label="Footer navigation">
            <div>
              <span className="footer-label">Explore</span>
              <Link href="/properties">Properties</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/trust">Trust and review</Link>
            </div>
            <div>
              <span className="footer-label">Participate</span>
              <Link href="/list-your-property">For owners and agents</Link>
              <Link href="/portfolio">For investors</Link>
              <Link href="/faqs">FAQs</Link>
              <span className="footer-subheading">Workspace previews</span>
              <Link href="/owner/dashboard">Owner / agent</Link>
              <Link href="/admin/dashboard">Renxt admin</Link>
            </div>
            <div>
              <span className="footer-label">Verify</span>
              <Link href="/verify-transaction">Check a transaction</Link>
              <Link href="/risk-disclosure">Risk disclosure</Link>
            </div>
            <div>
              <span className="footer-label">Company and legal</span>
              <Link href="/about">About Renxt</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
            </div>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Renxt</span>
          <span>Review the relevant property information and documents before making a decision.</span>
        </div>
      </Container>
    </footer>
  );
}
