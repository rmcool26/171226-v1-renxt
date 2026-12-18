/* eslint-disable */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = (process.env.RENXT_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const OUTPUT_DIR = path.join(process.cwd(), "artifacts", "hero-preview");
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const states = ["ideal", "loading", "empty", "error"];
const themes = ["light", "dark"];
const canvases = ["desktop", "mobile"];

const result = {
  baseUrl: BASE_URL,
  checkedAt: new Date().toISOString(),
  combinationsChecked: 0,
  failures: [],
  browserErrors: [],
  interactionChecks: [],
  screenshots: [],
};

function recordFailure(name, detail) {
  result.failures.push({ name, detail });
  console.error("FAIL " + name + " — " + detail);
}

function reviewUrl(state, theme, viewport) {
  const params = new URLSearchParams({
    __review: "1",
    __variant: "anatomy",
    __state: state,
    __theme: theme,
    __viewport: viewport,
  });
  return BASE_URL + "/?" + params.toString();
}

async function waitForApp(page) {
  const url = reviewUrl("ideal", "light", "desktop");
  let lastStatus = null;
  let lastError = "";
  for (let attempt = 0; attempt < 18; attempt += 1) {
    try {
      const response = await page.goto(url, { waitUntil: "networkidle", timeout: 20000 });
      lastStatus = response?.status() ?? null;
      await page.locator('[data-hero-variant="anatomy"]').waitFor({ state: "attached", timeout: 6000 });
      await page.locator(".renxt-hero--anatomy h1").waitFor({ state: "visible", timeout: 6000 });
      return true;
    } catch (error) {
      lastError = error.message;
      await page.waitForTimeout(3000);
    }
  }
  recordFailure("production build serves the Property Anatomy hero", "last HTTP status " + lastStatus + "; " + lastError);
  return false;
}

async function waitForAnimations(node) {
  await node.evaluate(async (element) => {
    const active = element.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running");
    await Promise.all(active.map((animation) => animation.finished.catch(() => undefined)));
  });
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await desktopContext.newPage();
    page.on("pageerror", (error) => result.browserErrors.push({
      message: error.message,
      stack: error.stack || "",
      url: page.url(),
    }));

    const ready = await waitForApp(page);
    if (!ready) {
      result.summary = { allChecksPassed: false, combinationsChecked: 0, failures: result.failures.length };
      fs.writeFileSync(path.join(OUTPUT_DIR, "hero-preview-report.json"), JSON.stringify(result, null, 2));
      process.exitCode = 1;
      return;
    }

    for (const state of states) {
      for (const theme of themes) {
        for (const viewport of canvases) {
          const name = ["anatomy", state, theme, viewport].join(" / ");
          try {
            const response = await page.goto(reviewUrl(state, theme, viewport), { waitUntil: "networkidle", timeout: 30000 });
            if (!response || response.status() >= 400) {
              recordFailure(name, "HTTP " + (response?.status() ?? "no response"));
              continue;
            }
            const hero = page.locator(".renxt-hero-theme").first();
            await hero.waitFor({ state: "visible", timeout: 10000 });
            const attrs = await hero.evaluate((node) => ({
              variant: node.getAttribute("data-hero-variant"),
              state: node.getAttribute("data-hero-state"),
              theme: node.getAttribute("data-theme"),
              heading: node.querySelector("h1")?.textContent?.trim() || "",
            }));
            const expected = { variant: "anatomy", state, theme };
            const mismatches = Object.keys(expected).filter((key) => attrs[key] !== expected[key]);
            if (mismatches.length) {
              recordFailure(name, "attribute mismatch: " + mismatches.map((key) => key + "=" + attrs[key]).join(", "));
            } else if (!attrs.heading.includes("See the property.") || !attrs.heading.includes("Understand the investment.")) {
              recordFailure(name, "unexpected or missing hero headline: " + attrs.heading);
            }
            if (viewport === "mobile") {
              const canvasWidth = await page.locator(".renxt-hero-canvas").evaluate((node) => Math.round(node.getBoundingClientRect().width));
              if (canvasWidth > 392) recordFailure(name, "mobile review canvas is " + canvasWidth + "px; expected 390px");
            }
            if (state === "loading" && await hero.locator('[aria-busy="true"]').count() === 0) recordFailure(name, "loading state has no aria-busy region");
            if (state === "error" && await hero.locator('[role="alert"]').count() === 0) recordFailure(name, "error state has no alert region");
            if (state === "empty" && await hero.locator('a[href="/properties"]').count() === 0) recordFailure(name, "empty state has no marketplace recovery link");
            result.combinationsChecked += 1;

            if (state === "ideal") {
              await waitForAnimations(hero);
              if (viewport === "desktop") {
                const file = path.join(OUTPUT_DIR, "anatomy-" + theme + "-desktop.png");
                await hero.screenshot({ path: file });
                result.screenshots.push(path.basename(file));
              }
              if (viewport === "mobile") {
                const file = path.join(OUTPUT_DIR, "anatomy-" + theme + "-mobile-canvas.png");
                await hero.screenshot({ path: file });
                result.screenshots.push(path.basename(file));
              }
            }
          } catch (error) {
            recordFailure(name, error.message);
          }
        }
      }
    }

    try {
      await page.goto(reviewUrl("ideal", "light", "desktop"), { waitUntil: "networkidle" });
      const property = page.getByRole("button", { name: /Focus on The property/ });
      const interest = page.getByRole("button", { name: /Focus on Investment interest/ });
      const documents = page.getByRole("button", { name: /Focus on Terms & documents/ });
      await interest.click();
      const interestSelected = await interest.getAttribute("aria-pressed");
      const interestFocus = await page.locator(".renxt-anatomy-visual__art").getAttribute("data-active-layer");
      await documents.click();
      const documentsSelected = await documents.getAttribute("aria-pressed");
      const documentsFocus = await page.locator(".renxt-anatomy-visual__art").getAttribute("data-active-layer");
      const propertySelected = await property.getAttribute("aria-pressed");
      const ok = interestSelected === "true" && interestFocus === "interest" &&
        documentsSelected === "true" && documentsFocus === "documents" && propertySelected === "false";
      result.interactionChecks.push({
        name: "Property Anatomy layers update the selected detail",
        passed: ok,
        detail: "interest=" + interestSelected + "/" + interestFocus + "; documents=" + documentsSelected + "/" + documentsFocus,
      });
      if (!ok) recordFailure("Property Anatomy layer interaction", "Layer selection and illustration focus did not stay in sync.");
    } catch (error) {
      recordFailure("Property Anatomy layer interaction", error.message);
    }

    try {
      const widthsToCheck = [320, 390, 768, 1024, 1440];
      const widths = [];
      for (const width of widthsToCheck) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
        const metrics = await page.evaluate(() => ({
          viewport: window.innerWidth,
          document: document.documentElement.scrollWidth,
        }));
        widths.push(metrics);
        if (metrics.document > metrics.viewport + 1) recordFailure("Responsive width " + width + "px", JSON.stringify(metrics));
      }
      result.interactionChecks.push({
        name: "No horizontal overflow at 320, 390, 768, 1024 and 1440px",
        passed: widths.every((item) => item.document <= item.viewport + 1),
        detail: JSON.stringify(widths),
      });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
      const mobileShot = path.join(OUTPUT_DIR, "anatomy-actual-mobile-390.png");
      await page.locator(".renxt-hero-theme").screenshot({ path: mobileShot });
      result.screenshots.push(path.basename(mobileShot));
    } catch (error) {
      recordFailure("Responsive viewport sweep", error.message);
    }

    try {
      const reduced = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
      const reducedPage = await reduced.newPage();
      await reducedPage.goto(reviewUrl("ideal", "light", "desktop"), { waitUntil: "networkidle" });
      const motion = await reducedPage.locator(".renxt-anatomy-visual-wrap").evaluate((node) => ({
        active: node.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running").length,
        animation: getComputedStyle(node).animationName,
      }));
      const ok = motion.active === 0 && motion.animation === "none";
      result.interactionChecks.push({
        name: "Reduced-motion preference removes the entrance animation",
        passed: ok,
        detail: JSON.stringify(motion),
      });
      if (!ok) recordFailure("Reduced motion", JSON.stringify(motion));
      await reduced.close();
    } catch (error) {
      recordFailure("Reduced motion", error.message);
    }

    result.summary = {
      combinationsChecked: result.combinationsChecked,
      combinationsExpected: states.length * themes.length * canvases.length,
      failures: result.failures.length,
      browserErrors: result.browserErrors.length,
      interactionChecks: result.interactionChecks.length,
      screenshots: result.screenshots.length,
      allChecksPassed: result.failures.length === 0 && result.browserErrors.length === 0 &&
        result.combinationsChecked === states.length * themes.length * canvases.length,
    };
    fs.writeFileSync(path.join(OUTPUT_DIR, "hero-preview-report.json"), JSON.stringify(result, null, 2));
    console.log("\nPROPERTY ANATOMY HERO QA\n" + JSON.stringify(result.summary, null, 2));
    if (!result.summary.allChecksPassed) process.exitCode = 1;
    await page.close();
    await desktopContext.close();
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
