/* eslint-disable */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const BASE_URL = (process.env.RENXT_BASE_URL || "https://v1-171226stage.vercel.app").replace(/\/$/, "");
const OUTPUT_DIR = path.join(process.cwd(), "artifacts");
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const ROUTES = [
  "/", "/properties", "/properties/qa-preview-property", "/properties/qa-preview-property/invest",
  "/how-it-works", "/process", "/trust", "/verify-transaction",
  "/verify-transaction/QA-PREVIEW-NOT-A-REAL-ID", "/list-your-property", "/faqs", "/about",
  "/contact", "/risk-disclosure", "/terms", "/privacy",
  "/login", "/register", "/forgot-password", "/verify-account", "/account-type",
  "/portfolio", "/portfolio/overview", "/portfolio/investments", "/portfolio/transactions",
  "/portfolio/distributions", "/portfolio/documents", "/portfolio/settings",
  "/owner", "/owner/dashboard", "/owner/properties", "/owner/properties/new",
  "/owner/profile", "/owner/verification", "/owner/documents", "/owner/activity", "/owner/settings",
  "/admin", "/admin/dashboard", "/admin/reviews/properties", "/admin/reviews/tokens",
  "/admin/reviews/spvs", "/admin/owners", "/admin/spvs", "/admin/properties",
  "/admin/users", "/admin/roles", "/admin/tokens", "/admin/distributions", "/admin/settings",
  "/admin/properties/QA-ONLY-NOT-A-RECORD", "/portfolio/investments/QA-ONLY-NOT-A-RECORD",
];

const RESPONSIVE_ROUTES = [
  "/", "/properties", "/properties/qa-preview-property", "/verify-transaction",
  "/list-your-property", "/login", "/portfolio", "/owner/properties/new",
  "/admin/dashboard", "/contact",
];

const ACCESSIBILITY_ROUTES = [
  "/", "/properties", "/verify-transaction", "/list-your-property",
  "/login", "/owner/properties/new", "/admin/dashboard",
];

const result = {
  baseUrl: BASE_URL,
  checkedAt: new Date().toISOString(),
  routeCount: 0,
  routeFailures: [],
  pageErrors: [],
  responsiveFailures: [],
  accessibility: [],
  interactionFailures: [],
  previewPostRequests: [],
  checks: [],
};

function record(name, passed, detail) {
  result.checks.push({ name, passed, detail: detail || "" });
  console.log((passed ? "PASS " : "FAIL ") + name + (detail ? " — " + detail : ""));
}

function absolute(route) {
  return BASE_URL + route;
}

async function openPage(context, route, checkDocument = true) {
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  let response = null;
  try {
    response = await page.goto(absolute(route), { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(250);
    if (!response || response.status() >= 400) {
      result.routeFailures.push({ route, status: response ? response.status() : null, error: "Unexpected HTTP response" });
    }
    const details = await page.evaluate(() => ({
      title: document.title,
      h1Count: document.querySelectorAll("h1").length,
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body ? document.body.scrollWidth : 0,
    }));
    if (checkDocument && (!details.title || details.h1Count < 1)) {
      result.routeFailures.push({ route, status: response ? response.status() : null, error: "Missing document title or H1", details });
    }
    if (errors.length) result.pageErrors.push({ route, errors });
    return { page, response, details };
  } catch (error) {
    result.routeFailures.push({ route, error: error.message });
    await page.close();
    return null;
  }
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 960 }, extraHTTPHeaders: { "Cache-Control": "no-cache" } });

    // Wait for the Vercel alias to serve the latest source CSS before running contrast checks.
    const stylePage = await desktop.newPage();
    let expectedStyles = false;
    let observedStyles = {};
    for (let attempt = 0; attempt < 6; attempt += 1) {
      await stylePage.goto(absolute("/"), { waitUntil: "domcontentloaded", timeout: 30000 });
      observedStyles = await stylePage.evaluate(() => {
        const read = (selector) => {
          const node = document.querySelector(selector);
          return node ? getComputedStyle(node).color : "not found";
        };
        return {
          heroLabel: read(".hero-record__row span"),
          footerSmall: read(".site-footer__small"),
          footerLabel: read(".footer-label"),
        };
      });
      if (Object.values(observedStyles).every((value) => value === "rgb(83, 100, 90)")) {
        expectedStyles = true;
        break;
      }
      await stylePage.waitForTimeout(5000);
    }
    record("latest contrast CSS is deployed", expectedStyles, JSON.stringify(observedStyles));
    await stylePage.close();

    for (const route of ROUTES) {
      const opened = await openPage(desktop, route);
      result.routeCount += 1;
      if (opened) {
        const status = opened.response ? opened.response.status() : "no response";
        record("route " + route, typeof status === "number" && status >= 200 && status < 400, String(status));
        await opened.page.close();
      } else {
        record("route " + route, false, "navigation failed");
      }
    }

    const robotsPage = await openPage(desktop, "/robots.txt", false);
    if (robotsPage) {
      const body = await robotsPage.page.locator("body").innerText();
      record("robots.txt served", robotsPage.response && robotsPage.response.status() === 200, body.slice(0, 180).replace(/\s+/g, " "));
      await robotsPage.page.close();
    } else record("robots.txt served", false, "navigation failed");

    const sitemapPage = await openPage(desktop, "/sitemap.xml", false);
    if (sitemapPage) {
      record("sitemap.xml served", sitemapPage.response && sitemapPage.response.status() === 200, "HTTP " + (sitemapPage.response ? sitemapPage.response.status() : "none"));
      await sitemapPage.page.close();
    } else record("sitemap.xml served", false, "navigation failed");

    for (const route of ["/", "/properties", "/list-your-property", "/verify-transaction", "/owner/properties/new", "/admin/dashboard"]) {
      const opened = await openPage(desktop, route);
      if (opened) {
        await opened.page.screenshot({ path: path.join(OUTPUT_DIR, "desktop" + (route === "/" ? "-home" : route.replace(/\//g, "-")) + ".png"), fullPage: true });
        await opened.page.close();
      }
    }

    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    for (const route of RESPONSIVE_ROUTES) {
      const opened = await openPage(mobile, route);
      if (opened) {
        const width = opened.details.documentWidth;
        const viewport = opened.details.viewportWidth;
        const overflow = Math.max(width, opened.details.bodyWidth) > viewport + 1;
        if (overflow) result.responsiveFailures.push({ route, viewport, documentWidth: width, bodyWidth: opened.details.bodyWidth });
        record("mobile 390px layout " + route, !overflow, "viewport " + viewport + "px; document " + width + "px");
        if (["/", "/properties", "/owner/properties/new"].includes(route)) {
          await opened.page.screenshot({ path: path.join(OUTPUT_DIR, "mobile" + (route === "/" ? "-home" : route.replace(/\//g, "-")) + ".png"), fullPage: true });
        }
        await opened.page.close();
      } else {
        result.responsiveFailures.push({ route, error: "navigation failed" });
        record("mobile 390px layout " + route, false, "navigation failed");
      }
    }

    const additionalViewports = [
      { label: "narrow 320px", width: 320, height: 760, routes: ["/", "/properties", "/verify-transaction", "/owner/properties/new", "/admin/dashboard"] },
      { label: "tablet 768px", width: 768, height: 1024, routes: ["/", "/properties", "/list-your-property", "/owner/properties/new", "/admin/dashboard"] },
    ];
    for (const spec of additionalViewports) {
      const context = await browser.newContext({ viewport: { width: spec.width, height: spec.height } });
      for (const route of spec.routes) {
        const opened = await openPage(context, route);
        if (opened) {
          const width = opened.details.documentWidth;
          const overflow = Math.max(width, opened.details.bodyWidth) > spec.width + 1;
          if (overflow) result.responsiveFailures.push({ route, viewport: spec.width, documentWidth: width, bodyWidth: opened.details.bodyWidth });
          record(spec.label + " layout " + route, !overflow, "viewport " + spec.width + "px; document " + width + "px");
          await opened.page.close();
        } else {
          result.responsiveFailures.push({ route, viewport: spec.width, error: "navigation failed" });
          record(spec.label + " layout " + route, false, "navigation failed");
        }
      }
      await context.close();
    }

    // Crawl internal anchors on representative public and workspace pages.
    const linkTargets = new Set();
    for (const route of ["/", "/properties", "/list-your-property", "/login", "/owner/dashboard", "/admin/dashboard"]) {
      const page = await desktop.newPage();
      try {
        await page.goto(absolute(route), { waitUntil: "domcontentloaded" });
        const hrefs = await page.locator("a[href]").evaluateAll((nodes) =>
          [...new Set(nodes.map((node) => node.href).filter((href) => new URL(href).origin === location.origin))]
        );
        for (const href of hrefs) linkTargets.add(href);
      } catch (error) {
        result.routeFailures.push({ route, error: "Internal-link crawl failed: " + error.message });
      } finally {
        await page.close();
      }
    }
    const brokenLinks = [];
    for (const href of linkTargets) {
      try {
        const response = await desktop.request.get(href, { timeout: 15000 });
        if (response.status() >= 400) brokenLinks.push({ href, status: response.status() });
      } catch (error) {
        brokenLinks.push({ href, error: error.message });
      }
    }
    record("representative internal links resolve", brokenLinks.length === 0, linkTargets.size + " unique same-origin links checked");
    if (brokenLinks.length) result.routeFailures.push(...brokenLinks);

    const menuPage = await mobile.newPage();
    await menuPage.goto(absolute("/"), { waitUntil: "domcontentloaded" });
    const menuButton = menuPage.getByRole("button", { name: "Open menu" });
    if (await menuButton.count()) {
      await menuButton.click();
      const menu = menuPage.locator("#mobile-navigation");
      const opened = await menu.isVisible();
      await menuPage.keyboard.press("Escape");
      const closed = await menu.count() === 0;
      const focusRestored = await menuPage.evaluate(() => document.activeElement?.getAttribute("aria-label") === "Open menu");
      record("mobile navigation opens", opened);
      record("mobile navigation closes on Escape", closed);
      record("mobile menu restores focus", focusRestored);
      if (!opened || !closed || !focusRestored) result.interactionFailures.push("Mobile menu Escape/focus behavior failed");
    } else {
      record("mobile navigation control exists", false, "Open menu button not found");
      result.interactionFailures.push("Mobile menu trigger not found");
    }
    await menuPage.close();

    const transactionPage = await desktop.newPage();
    transactionPage.on("request", (request) => {
      if (request.method() === "POST") result.previewPostRequests.push({ route: "/verify-transaction", url: request.url(), method: request.method() });
    });
    try {
      await transactionPage.goto(absolute("/verify-transaction"), { waitUntil: "domcontentloaded" });
      await transactionPage.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
      await transactionPage.waitForTimeout(800);
      await transactionPage.locator("#transaction-id").fill("QA-ONLY-NOT-A-REAL-ID");
      await transactionPage.getByRole("button", { name: /Check public record/ }).click();
      const status = transactionPage.locator('.form-message[role="status"]');
      await status.waitFor({ state: "visible", timeout: 10000 });
      const transactionMessage = await status.innerText();
      const safe = /not connected|not requested or verified/i.test(transactionMessage);
      record("transaction lookup remains disconnected", safe, transactionMessage);
      if (!safe) result.interactionFailures.push("Transaction lookup returned an unexpected status message");
    } catch (error) {
      result.interactionFailures.push("Transaction lookup preview test failed: " + error.message);
      record("transaction lookup remains disconnected", false, error.message);
    } finally {
      await transactionPage.close();
    }

    const accountPage = await desktop.newPage();
    accountPage.on("request", (request) => {
      if (request.method() === "POST") result.previewPostRequests.push({ route: "/login", url: request.url(), method: request.method() });
    });
    try {
      await accountPage.goto(absolute("/login"), { waitUntil: "domcontentloaded" });
      await accountPage.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
      await accountPage.waitForTimeout(800);
      await accountPage.locator('input[type="email"]').fill("qa-preview@example.invalid");
      await accountPage.locator('input[type="password"]').fill("not-a-real-password");
      await accountPage.getByRole("button", { name: /^Log in/ }).click();
      const status = accountPage.locator('.form-message[role="status"]');
      await status.waitFor({ state: "visible", timeout: 10000 });
      const accountMessage = await status.innerText();
      const safe = /not connected|no information was sent/i.test(accountMessage);
      record("login preview does not authenticate", safe, accountMessage);
      if (!safe) result.interactionFailures.push("Login preview returned an unexpected status message");
    } catch (error) {
      result.interactionFailures.push("Login preview test failed: " + error.message);
      record("login preview does not authenticate", false, error.message);
    } finally {
      await accountPage.close();
    }

    const wizardPage = await desktop.newPage();
    let wizardOk = true;
    try {
      await wizardPage.goto(absolute("/owner/properties/new"), { waitUntil: "domcontentloaded" });
      await wizardPage.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
      await wizardPage.waitForTimeout(800);
      for (let step = 1; step <= 6; step += 1) {
        const continueButton = wizardPage.locator(".wizard-shell").getByRole("button", { name: "Continue" });
        if (!(await continueButton.count())) { wizardOk = false; break; }
        await continueButton.click();
      }
      const reviewButton = wizardPage.locator(".wizard-shell").getByRole("button", { name: /Review entered fields/ });
      if (await reviewButton.count()) await reviewButton.click();
      else wizardOk = false;
      const submitButton = wizardPage.locator(".wizard-shell").getByRole("button", { name: /Submit for review/ });
      const submitDisabled = await submitButton.count() > 0 ? await submitButton.isDisabled() : false;
      const reviewText = await wizardPage.locator(".wizard-shell").innerText();
      wizardOk = wizardOk && submitDisabled && /not been saved or submitted|not been created/i.test(reviewText);
    } catch (error) {
      wizardOk = false;
      result.interactionFailures.push("Owner wizard preview test failed: " + error.message);
    } finally {
      await wizardPage.close();
    }
    record("property wizard remains local and non-submitting", wizardOk, "Seven-step navigation and disabled final submission checked");

    for (const route of ACCESSIBILITY_ROUTES) {
      const page = await desktop.newPage();
      try {
        await page.goto(absolute(route), { waitUntil: "domcontentloaded" });
        const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        const summary = {
          route,
          violations: audit.violations.map((v) => ({
            id: v.id, impact: v.impact, description: v.description,
            affected: v.nodes.length,
            examples: v.nodes.slice(0, 3).map((n) => n.target),
          })),
          passes: audit.passes.length,
        };
        result.accessibility.push(summary);
        record("axe accessibility " + route, summary.violations.length === 0, summary.violations.length + " violation(s) across " + summary.violations.reduce((sum, item) => sum + item.affected, 0) + " affected nodes");
      } catch (error) {
        result.accessibility.push({ route, error: error.message });
        record("axe accessibility " + route, false, error.message);
      }
      await page.close();
    }

    record("preview interactions issue no POST requests", result.previewPostRequests.length === 0, result.previewPostRequests.length + " POST request(s)");
    record("no uncaught page errors", result.pageErrors.length === 0, result.pageErrors.length + " page(s) with errors");

    result.summary = {
      routesChecked: result.routeCount,
      routeFailures: result.routeFailures.length,
      pageErrorPages: result.pageErrors.length,
      responsiveFailures: result.responsiveFailures.length,
      interactionFailures: result.interactionFailures.length,
      accessibilityViolations: result.accessibility.reduce((sum, item) => sum + (item.violations || []).length, 0),
      criticalAccessibilityViolations: result.accessibility.reduce((sum, item) => sum + (item.violations || []).filter((v) => v.impact === "critical").length, 0),
      seriousAccessibilityViolations: result.accessibility.reduce((sum, item) => sum + (item.violations || []).filter((v) => v.impact === "serious").length, 0),
      allChecksPassed: result.checks.every((check) => check.passed) &&
        result.routeFailures.length === 0 &&
        result.pageErrors.length === 0 &&
        result.responsiveFailures.length === 0 &&
        result.interactionFailures.length === 0,
    };

    fs.writeFileSync(path.join(OUTPUT_DIR, "qa-report.json"), JSON.stringify(result, null, 2));
    console.log("\nQA SUMMARY\n" + JSON.stringify(result.summary, null, 2));

    if (!result.summary.allChecksPassed) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
