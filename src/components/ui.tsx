import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={"container " + className}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function PageIntro({
  eyebrow,
  title,
  children,
  actions,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="page-intro">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h1>{title}</h1>
      {children ? <div className="page-intro__body">{children}</div> : null}
      {actions ? <div className="button-row page-intro__actions">{actions}</div> : null}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-title">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2>{title}</h2>
      {children ? <div className="section-title__body">{children}</div> : null}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
}) {
  return (
    <Link className={"button button--" + variant + (className ? " " + className : "")} href={href}>
      {children}
      {variant !== "text" ? <span aria-hidden="true" className="button__arrow">↗</span> : null}
    </Link>
  );
}

export function Notice({
  children,
  tone = "quiet",
  title,
}: {
  children: ReactNode;
  tone?: "quiet" | "warning" | "plain";
  title?: string;
}) {
  return (
    <aside className={"notice notice--" + tone} role="note">
      <span className="notice__mark" aria-hidden="true">i</span>
      <div>
        {title ? <strong>{title}</strong> : null}
        <div>{children}</div>
      </div>
    </aside>
  );
}

export function EmptyState({
  title,
  children,
  action,
  icon = "—",
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  icon?: string;
}) {
  return (
    <div className="empty-state">
      <div className="empty-state__symbol" aria-hidden="true">{icon}</div>
      <div className="empty-state__copy">
        <h3>{title}</h3>
        <div>{children}</div>
        {action ? <div className="empty-state__action">{action}</div> : null}
      </div>
    </div>
  );
}

export function PreviewBadge({ children = "Preview only" }: { children?: ReactNode }) {
  return <span className="preview-badge">{children}</span>;
}

export function DataLabel({ children }: { children: ReactNode }) {
  return <span className="data-label">{children}</span>;
}

export function Divider() {
  return <hr className="divider" />;
}