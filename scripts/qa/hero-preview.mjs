/* eslint-disable */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = (process.env.RENXT_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const OUTPUT_DIR = path.join(process.cwd(), "artifacts", "hero-preview");
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const variants = ["discovery", "editorial", "guided"];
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

function reviewUrl(variant, state, theme, viewport) {
  const params = new URLSearchParams({
    __review: "1",
    __variant: variant,
    __state: state,
    __theme: theme,
    __viewport: viewport,
  });
  return BASE_URL + "/?" + params.toString();
}

async function waitForApp(page) {
  const url = reviewUrl("discovery", "ideal", "light", "desktop");
  let lastStatus = null;
  let lastError = "";
  for (let attempt = 0; attempt < 18; attempt += 1) {
    try {
      const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20000 });
      lastStatus = response?.status() ?? null;
      await page.locator('[data-hero-variant="discovery"]').waitFor({ state: "attached", timeout: 6000 });
      await page.locator(".renxt-hero--discovery h1").waitFor({ state: "visible", timeout: 6000 });
      return true;
    } catch (error) {
      lastError = error.message;
      await page.waitForTimeout(5000);
    }
  }
  recordFailure("production build serves the Discovery hero", "last HTTP status " + lastStatus + "; " + lastError);
  return false;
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

    for (const variant of variants) {
      for (const state of states) {
        for (const theme of themes) {
          for (const viewport of canvases) {
            const name = [variant, state, theme, viewport].join(" / ");
            try {
              const response = await page.goto(reviewUrl(variant, state, theme, viewport), {
                waitUntil: "domcontentloaded",
                timeout: 30000,
              });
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
              const expected = { variant, state, theme };
              const mismatches = Object.keys(expected).filter((key) => attrs[key] !== expected[key]);
              if (mismatches.length) {
                recordFailure(name, "attribute mismatch: " + mismatches.map((key) => key + "=" + attrs[key]).join(", "));
              } else if (!attrs.heading) {
                recordFailure(name, "missing visible hero heading");
              }

              const canvas = page.locator(".renxt-hero-canvas").first();
              const canvasWidth = await canvas.evaluate((node) => Math.round(node.getBoundingClientRect().width));
              if (viewport === "mobile" && canvasWidth > 392) {
                recordFailure(name, "mobile review canvas is " + canvasWidth + "px wide, expected 390px");
              }

              if (state === "loading") {
                const busy = await page.locator('.renxt-hero-theme [aria-busy="true"]').count();
                if (!busy) recordFailure(name, "loading state has no aria-busy region");
              }
              if (state === "error") {
                const alert = await page.locator('.renxt-hero-theme [role="alert"]').count();
                if (!alert) recordFailure(name, "error state has no alert region");
              }
              if (state === "empty") {
                const hasRecovery = await page.locator('.renxt-hero-theme a[href]').count();
                if (!hasRecovery) recordFailure(name, "empty state has no recovery link");
              }
              result.combinationsChecked += 1;

              if (variant === "discovery" && state === "ideal" && (viewport === "desktop" || viewport === "mobile")) {
                await hero.evaluate(async (node) => {
                  const active = node.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running");
                  await Promise.all(active.map((animation) => animation.finished.catch(() => undefined)));
                });
              }

              if (variant === "discovery" && state === "ideal" && viewport === "desktop") {
                const file = path.join(OUTPUT_DIR, "discovery-" + theme + "-desktop.png");
                await hero.screenshot({ path: file });
                result.screenshots.push(path.basename(file));
              }
              if (variant === "discovery" && state === "ideal" && viewport === "mobile") {
                const file = path.join(OUTPUT_DIR, "discovery-" + theme + "-mobile-canvas.png");
                await hero.screenshot({ path: file });
                result.screenshots.push(path.basename(file));
              }
            } catch (error) {
              recordFailure(name, error.message);
            }
          }
        }
      }
    }

    try {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.goto(reviewUrl("discovery", "ideal", "light", "desktop"), { waitUntil: "domcontentloaded" });
      const hospitality = page.getByRole("button", { name: /Hospitality/ });
      await hospitality.click();
      const pressed = await hospitality.getAttribute("aria-pressed");
      const detail = await page.locator(".renxt-category-detail__copy h3").innerText();
      const ok = pressed === "true" && /operates/i.test(detail);
      result.interactionChecks.push({ name: "Hospitality category updates selection and guidance", passed: ok, detail });
      if (!ok) recordFailure("Discovery category interaction", "pressed=" + pressed + "; detail=" + detail);
    } catch (error) {
      recordFailure("Discovery category interaction", error.message);
    }

    try {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(BASE_URL + "/", { waitUntil: "domcontentloaded" });
      const widths = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      const ok = widths.document <= widths.viewport + 1;
      result.interactionChecks.push({ name: "390px actual mobile reflow", passed: ok, detail: JSON.stringify(widths) });
      if (!ok) recordFailure("390px actual mobile reflow", JSON.stringify(widths));
      await page.locator(".renxt-hero-theme").evaluate(async (node) => {
        const active = node.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running");
        await Promise.all(active.map((animation) => animation.finished.catch(() => undefined)));
      });
      const mobileShot = path.join(OUTPUT_DIR, "discovery-actual-mobile-390.png");
      await page.locator(".renxt-hero-theme").screenshot({ path: mobileShot });
      result.screenshots.push(path.basename(mobileShot));
    } catch (error) {
      recordFailure("390px actual mobile reflow", error.message);
    }

    try {
      const reduced = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        reducedMotion: "reduce",
      });
      const reducedPage = await reduced.newPage();
      await reducedPage.goto(reviewUrl("discovery", "ideal", "light", "desktop"), { waitUntil: "domcontentloaded" });
      const motion = await reducedPage.locator(".renxt-hero-product").evaluate((node) => ({
        activeAnimations: node.getAnimations().length,
        animationName: getComputedStyle(node).animationName,
        transitionDuration: getComputedStyle(node).transitionDuration,
      }));
      const drawing = await reducedPage.locator(".renxt-hero-building path").first().evaluate((node) => ({
        activeAnimations: node.getAnimations().length,
        animationName: getComputedStyle(node).animationName,
        transitionDuration: getComputedStyle(node).transitionDuration,
      }));
      const ok = motion.activeAnimations === 0 && drawing.activeAnimations === 0 &&
        (!motion.animationName || motion.animationName === "none") &&
        (!drawing.animationName || drawing.animationName === "none");
      result.interactionChecks.push({
        name: "reduced-motion removes entrance and drawing animations",
        passed: ok,
        detail: "panel=" + JSON.stringify(motion) + "; drawing=" + JSON.stringify(drawing),
      });
      if (!ok) recordFailure("reduced-motion", "panel=" + JSON.stringify(motion) + "; drawing=" + JSON.stringify(drawing));
      await reduced.close();
    } catch (error) {
      recordFailure("reduced-motion", error.message);
    }

    result.summary = {
      combinationsChecked: result.combinationsChecked,
      combinationsExpected: variants.length * states.length * themes.length * canvases.length,
      failures: result.failures.length,
      browserErrors: result.browserErrors.length,
      interactionChecks: result.interactionChecks.length,
      screenshots: result.screenshots.length,
      allChecksPassed: result.failures.length === 0 && result.browserErrors.length === 0 &&
        result.combinationsChecked === variants.length * states.length * themes.length * canvases.length,
    };

    fs.writeFileSync(path.join(OUTPUT_DIR, "hero-preview-report.json"), JSON.stringify(result, null, 2));
    console.log("\nHERO PREVIEW QA\n" + JSON.stringify(result.summary, null, 2));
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
