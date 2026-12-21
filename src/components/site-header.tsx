"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { publicLinks } from "@/lib/site";

const navLinks = [...publicLinks, { href: "/portfolio", label: "Portfolio" }];
const homeNavLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/portfolio", label: "For Investors" },
  { href: "/trust", label: "Trust & Review" },
  { href: "/list-your-property", label: "For Owners" },
  { href: "/trust", label: "Trust & Review" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const currentNavLinks = isHome ? homeNavLinks : navLinks;
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className={isHome ? "site-header site-header--home" : "site-header"}>
      <div className="container site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="Renxt home" onClick={() => setMenuOpen(false)}>
          <Image src="/brand/logo-primary.svg" alt="Renxt" width={165} height={42} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {currentNavLinks.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"));
            return <Link key={item.href} href={item.href} className={active ? "nav-link is-active" : "nav-link"} aria-current={active ? "page" : undefined}>{item.label}</Link>;
          })}
        </nav>
        <div className="site-header__actions">
          {isHome ? (
            <>
              <Link href="/login" className="home-header-login">Log in</Link>
              <Link href="/properties" className="button button--small home-header-start">Explore properties <span aria-hidden="true">↗</span></Link>
            </>
          ) : (
            <>
              <Link href="/list-your-property" className="header-owner-link">List your property</Link>
              <Link href="/login" className="button button--small">Log in <span aria-hidden="true">↗</span></Link>
            </>
          )}
        </div>
        <button ref={triggerRef} className="mobile-menu-trigger" type="button" aria-expanded={menuOpen}
          aria-controls="mobile-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
      </div>
      {menuOpen ? (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <div className="container mobile-nav__inner">
            {currentNavLinks.map((item) => <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<span aria-hidden="true">↗</span></Link>)}
            {isHome ? (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)}>Log in<span aria-hidden="true">↗</span></Link>
                <Link href="/properties" onClick={() => setMenuOpen(false)}>Explore properties<span aria-hidden="true">↗</span></Link>
              </>
            ) : (
              <>
                <Link href="/list-your-property" onClick={() => setMenuOpen(false)}>List your property<span aria-hidden="true">↗</span></Link>
                <Link href="/login" onClick={() => setMenuOpen(false)}>Log in<span aria-hidden="true">↗</span></Link>
              </>
            )}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function PreviewRibbon() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <div className="preview-ribbon">
      <div className="container preview-ribbon__inner">
        <span className="preview-ribbon__dot" aria-hidden="true" />
        <span>Interactive preview</span>
        <span className="preview-ribbon__divider" aria-hidden="true">/</span>
        <span>Property data and platform services are not connected</span>
      </div>
    </div>
  );
}
