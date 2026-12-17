import Link from "next/link";
import { Container, PageIntro, ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="404 · Page not found" title="This page isn't available.">
        <p>The address may have changed, or the page may not be part of the current Renxt preview.</p>
        <div className="button-row page-intro__actions">
          <ButtonLink href="/">Go to Renxt home</ButtonLink>
          <Link href="/properties" className="button button--secondary">Explore properties</Link>
        </div>
      </PageIntro>
    </Container>
  );
}