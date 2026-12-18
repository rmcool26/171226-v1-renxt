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
const widthsToCheck = [320, 360, 375, 390, 414, 480, 640, 650, 680, 768, 900, 960, 961, 1000, 1024, 1280, 1440, 1920];

const result = {
  baseUrl: BASE_URL,
  checkedAt: new Date().toISOString(),
  combinationsChecked: 0,
  failures: [],
  browserErrors: [],
  interactionChecks: [],
  viewportChecks: [],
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
function contrastRatio(rgbA, rgbB) {
  const luminance = (rgb) => {
    const values = rgb.map((v) => {
      const c = v / 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
  };
  const a = luminance(rgbA), b = luminance(rgbB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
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
              eyebrow: node.querySelector(".renxt-anatomy-copy .eyebrow")?.textContent?.trim() || "",
              lead: node.querySelector(".renxt-anatomy-lead")?.textContent?.trim() || "",
            }));
            const expected = { variant: "anatomy", state, theme };
            const mismatches = Object.keys(expected).filter((key) => attrs[key] !== expected[key]);
            if (mismatches.length) {
              recordFailure(name, "attribute mismatch: " + mismatches.map((key) => key + "=" + attrs[key]).join(", "));
            }
            if (!attrs.heading.includes("See the property.") || !attrs.heading.includes("Understand the investment.")) {
              recordFailure(name, "approved headline missing: " + attrs.heading);
            }
            if (attrs.eyebrow.toLowerCase() !== "go beyond the listing") {
              recordFailure(name, "approved eyebrow mismatch: " + attrs.eyebrow);
            }

            if (viewport === "mobile" && state === "ideal") {
              const mobileLayout = await page.locator(".renxt-anatomy-layout").evaluate((node) => ({
                outerColumns: getComputedStyle(node).gridTemplateColumns.trim().split(" ").filter(Boolean).length,
                stageColumns: getComputedStyle(node.querySelector(".renxt-anatomy-stage")).gridTemplateColumns.trim().split(" ").filter(Boolean).length,
              }));
              if (mobileLayout.outerColumns !== 1 || mobileLayout.stageColumns !== 1) {
                recordFailure(name, "mobile review canvas did not use the stacked layout: " + JSON.stringify(mobileLayout));
              }
            }

            if (state === "ideal") {
              const image = page.locator(".renxt-anatomy-artwork");
              const loaded = await image.evaluate((node) => ({
                svg: node instanceof SVGSVGElement,
                title: Boolean(node.querySelector("title")?.textContent),
                desc: Boolean(node.querySelector("desc")?.textContent),
                box: (() => { const r = node.getBoundingClientRect(); return { width: Math.round(r.width), height: Math.round(r.height) }; })(),
              }));
              if (!loaded.svg || !loaded.title || !loaded.desc || loaded.box.width < 180 || loaded.box.height < 140) {
                recordFailure(name, "architectural illustration missing or unexpectedly small: " + JSON.stringify(loaded));
              }
              const buttons = page.locator(".renxt-anatomy-layer");
              if (await buttons.count() !== 3) recordFailure(name, "expected 3 anatomy controls");
              const minHeight = await buttons.evaluateAll((nodes) => Math.min(...nodes.map((node) => Math.round(node.getBoundingClientRect().height))));
              if (minHeight < 44) recordFailure(name, "anatomy controls are smaller than 44px: " + minHeight);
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
              } else {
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
      const buttons = page.locator(".renxt-anatomy-layer");
      const expectedLayers = ["property", "interest", "documents"];
      for (let i = 0; i < expectedLayers.length; i += 1) {
        await buttons.nth(i).click();
        const selected = await buttons.nth(i).getAttribute("aria-pressed");
        const active = await page.locator(".renxt-anatomy-illustration").getAttribute("data-active-layer");
        if (selected !== "true" || active !== expectedLayers[i]) {
          recordFailure("Layer interaction " + expectedLayers[i], "aria-pressed=" + selected + "; active=" + active);
        }
      }
      result.interactionChecks.push({ name: "All three anatomy annotations select and highlight their layer", passed: !result.failures.some(f => f.name.startsWith("Layer interaction")) });
    } catch (error) {
      recordFailure("Layer interaction", error.message);
    }

    try {
      const viewportResults = [];
      for (const width of widthsToCheck) {
        await page.setViewportSize({ width, height: width <= 680 ? 900 : 1000 });
        await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
        const metrics = await page.evaluate(() => {
          const hero = document.querySelector(".renxt-hero-theme");
          const stage = document.querySelector(".renxt-anatomy-stage");
          const image = document.querySelector(".renxt-anatomy-artwork");
          const buttons = [...document.querySelectorAll(".renxt-anatomy-layer")];
          return {
            viewport: window.innerWidth,
            document: document.documentElement.scrollWidth,
            heroHeight: Math.round(hero?.getBoundingClientRect().height || 0),
            stageWidth: Math.round(stage?.getBoundingClientRect().width || 0),
            layoutColumns: getComputedStyle(document.querySelector(".renxt-anatomy-layout")).gridTemplateColumns.trim().split(" ").filter(Boolean).length,
            stageColumns: getComputedStyle(stage).gridTemplateColumns.trim().split(" ").filter(Boolean).length,
            ctaDirection: getComputedStyle(document.querySelector(".renxt-anatomy-actions")).flexDirection,
            minControlHeight: buttons.length ? Math.round(Math.min(...buttons.map(b => b.getBoundingClientRect().height))) : 0,
            illustrationWidth: Math.round(image?.getBoundingClientRect().width || 0),
          };
        });
        viewportResults.push(metrics);
        result.viewportChecks.push(metrics);
        const expectedLayoutColumns = width > 960 ? 2 : 1;
        const expectedStageColumns = width > 640 ? 2 : 1;
        const expectedCtaDirection = width < 360 ? "column" : "row";
        if (metrics.document > metrics.viewport + 1) recordFailure("Responsive width " + width + "px", JSON.stringify(metrics));
        if (metrics.layoutColumns !== expectedLayoutColumns) recordFailure("Outer layout breakpoint " + width + "px", JSON.stringify(metrics));
        if (metrics.stageColumns !== expectedStageColumns) recordFailure("Illustration/callout breakpoint " + width + "px", JSON.stringify(metrics));
        if (metrics.ctaDirection !== expectedCtaDirection) recordFailure("CTA direction " + width + "px", JSON.stringify(metrics));
        if (width <= 640 && metrics.minControlHeight < 44) recordFailure("Mobile hit target " + width + "px", JSON.stringify(metrics));
      }
      result.interactionChecks.push({
        name: "Responsive reflow and tap targets at 14 viewport widths",
        passed: viewportResults.every(m => m.document <= m.viewport + 1 &&
          m.layoutColumns === (m.viewport > 960 ? 2 : 1) &&
          m.stageColumns === (m.viewport > 640 ? 2 : 1) &&
          m.ctaDirection === (m.viewport < 360 ? "column" : "row") &&
          (m.viewport > 640 || m.minControlHeight >= 44)),
        detail: JSON.stringify(viewportResults),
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
        name: "Reduced-motion preference removes entrance and layer animations",
        passed: ok,
        detail: JSON.stringify(motion),
      });
      if (!ok) recordFailure("Reduced motion", JSON.stringify(motion));
      await reduced.close();
    } catch (error) {
      recordFailure("Reduced motion", error.message);
    }

    try {
      for (const theme of themes) {
        await page.goto(reviewUrl("ideal", theme, "desktop"), { waitUntil: "networkidle" });
        const contrast = await page.locator(".renxt-hero-theme").evaluate((root) => {
          const parse = (value) => value.slice(value.indexOf("(") + 1, value.indexOf(")"))
            .split(",").slice(0,3).map((channel) => Number(channel.trim()));
          const luminance = (rgb) => rgb.map(v => { const c=v/255; return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4); }).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
          const ratio = (a,b) => { const x=luminance(a), y=luminance(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
          const bgValue = getComputedStyle(root.querySelector(".renxt-hero")).backgroundColor;
          const headingValue = getComputedStyle(root.querySelector("h1")).color;
          const bodyValue = getComputedStyle(root.querySelector(".renxt-anatomy-lead")).color;
          const actionBgValue = getComputedStyle(root.querySelector(".renxt-anatomy-actions .button")).backgroundColor;
          const actionTextValue = getComputedStyle(root.querySelector(".renxt-anatomy-actions .button")).color;
          const bg = parse(bgValue);
          const heading = parse(headingValue);
          const body = parse(bodyValue);
          const actionBg = parse(actionBgValue);
          const actionText = parse(actionTextValue);
          return {
            heading: ratio(heading,bg),
            body: ratio(body,bg),
            action: ratio(actionText,actionBg),
            colors: { background: bgValue, heading: headingValue, body: bodyValue, actionBackground: actionBgValue, actionText: actionTextValue }
          };
        });
        const passed = contrast.heading >= 4.5 && contrast.body >= 4.5 && contrast.action >= 4.5;
        result.interactionChecks.push({
          name: "Text and CTA contrast (" + theme + ")",
          passed,
          detail: JSON.stringify(contrast),
        });
        if (!passed) recordFailure("Text contrast (" + theme + ")", JSON.stringify(contrast));
      }
    } catch (error) {
      recordFailure("Text contrast", error.message);
    }
    result.summary = {
      combinationsChecked: result.combinationsChecked,
      combinationsExpected: states.length * themes.length * canvases.length,
      viewportWidthsChecked: result.viewportChecks.length,
      failures: result.failures.length,
      browserErrors: result.browserErrors.length,
      interactionChecks: result.interactionChecks.length,
      screenshots: result.screenshots.length,
      allChecksPassed: result.failures.length === 0 && result.browserErrors.length === 0 &&
        result.combinationsChecked === states.length * themes.length * canvases.length &&
        result.viewportChecks.length === widthsToCheck.length,
    };
    fs.writeFileSync(path.join(OUTPUT_DIR, "hero-preview-report.json"), JSON.stringify(result, null, 2));
    console.log("\nPROPERTY ANATOMY HERO QA\n" + JSON.stringify(result.summary, null, 2));
    if (!result.summary.allChecksPassed) process.exitCode = 1;
    await page.close();
    await context.close();
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
