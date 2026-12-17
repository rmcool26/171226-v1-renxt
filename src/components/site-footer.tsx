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
            <p className="site-footer__small">A property marketplace preview. Live inventory and account services are not connected.</p>
          </div>
          <div className="site-footer__links">
            <div>
              <span className="footer-label">Explore</span>
              <Link href="/properties">Properties</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/process">Process</Link>
              <Link href="/trust">Trust</Link>
              <Link href="/about">About Renxt</Link>
            </div>
            <div>
              <span className="footer-label">Participate</span>
              <Link href="/list-your-property">List your property</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/faqs">FAQs</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <span className="footer-label">Verify</span>
              <Link href="/verify-transaction">Verify transaction</Link>
              <Link href="/risk-disclosure">Risk disclosure</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
            </div>
            <div>
              <span className="footer-label">Workspace previews</span>
              <Link href="/portfolio/overview">Investor</Link>
              <Link href="/owner/dashboard">Owner / agent</Link>
              <Link href="/admin/dashboard">Renxt admin</Link>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Renxt</span>
          <span>Preview experience · Not a live investment service</span>
        </div>
      </Container>
    </footer>
  );
}