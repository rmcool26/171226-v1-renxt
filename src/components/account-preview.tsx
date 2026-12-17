import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AccountPreviewForm } from "@/components/preview-forms";
import { Notice } from "@/components/ui";
import { PreviewRibbon } from "@/components/site-header";

export function AccountPreviewPage({
  title,
  intro,
  mode,
  footer,
  children,
}: {
  title: string;
  intro: string;
  mode?: "login" | "register" | "reset";
  footer?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      <PreviewRibbon />
      <div className="account-layout">
        <main className="account-main">
          <Link href="/" className="account-brand" aria-label="Renxt home">
            <Image src="/brand/logo-primary.svg" alt="Renxt" width={150} height={38} priority />
          </Link>
          <div className="account-card">
            <p className="eyebrow">Your Renxt account</p>
            <h1>{title}</h1>
            <p>{intro}</p>
            <Notice tone="warning" title="Account services are not connected">
              Do not enter real credentials or personal details. This preview does not authenticate, register, verify or recover an account.
            </Notice>
            {mode ? <div style={{ marginTop: 22 }}><AccountPreviewForm mode={mode} /></div> : children}
            {footer ? <div style={{ marginTop: 22 }}>{footer}</div> : null}
          </div>
        </main>
        <aside className="account-aside">
          <div>
            <span className="account-aside__mark">Clarity before commitment</span>
            <h2>Know the asset. Understand the interest.</h2>
            <p>Review the property information, understand what is available and check public transaction records by Transaction ID.</p>
          </div>
          <span className="small-copy">Preview interface · No account data is connected</span>
        </aside>
      </div>
    </>
  );
}