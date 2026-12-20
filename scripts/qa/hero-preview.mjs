/* eslint-disable */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = (process.env.RENXT_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const OUTPUT_DIR = path.join(process.cwd(), "artifacts", "hero-preview");
const states = ["ideal", "loading", "empty", "error"];
const themes = ["light", "dark"];
const canvases = ["desktop", "mobile"];
const widthsToCheck = [320, 360, 375, 390, 414, 480, 640, 650, 680, 768, 900, 960, 961, 1000, 1024, 1180, 1280, 1366, 1440, 1648, 1920];

const result = {
  baseUrl: BASE_URL,
  checkedAt: new Date().toISOString(),
  combinationsChecked: 0,
  failures: [],
  browserErrors: [],
  assetFailures: [],
  interactionChecks: [],
  viewportChecks: [],
  screenshots: [],
};

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
function fail(name, detail) {
  result.failures.push({ name, detail });
  console.error("FAIL " + name + " — " + detail);
}
function reviewUrl(state, theme, viewport) {
  const params = new URLSearchParams({
    __review: "1",
    __variant: "editorial-marketplace",
    __state: state,
    __theme: theme,
    __viewport: viewport,
  });
  return BASE_URL + "/?" + params.toString();
}
async function waitForAnimations(locator) {
  await locator.evaluate(async (element) => {
    const active = element.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running");
    await Promise.all(active.map((animation) => animation.finished.catch(() => undefined)));
  });
}
function parseRgb(value) {
  return value.slice(value.indexOf("(") + 1, value.indexOf(")")).split(",").slice(0, 3).map((part) => Number(part.trim()));
}
function luminance(rgb) {
  const values = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
}
function contrast(a, b) {
  const one = luminance(a), two = luminance(b);
  return (Math.max(one, two) + 0.05) / (Math.min(one, two) + 0.05);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    page.on("pageerror", (error) => result.browserErrors.push({ message: error.message, stack: error.stack || "", url: page.url() }));
    page.on("response", (response) => {
      if (response.url().includes("images.unsplash.com") && response.status() >= 400) {
        result.assetFailures.push({ url: response.url(), status: response.status() });
      }
    });

    for (const state of states) {
      for (const theme of themes) {
        for (const viewport of canvases) {
          const name = ["editorial-marketplace", state, theme, viewport].join(" / ");
          try {
            const response = await page.goto(reviewUrl(state, theme, viewport), { waitUntil: "networkidle", timeout: 30000 });
            if (!response || response.status() >= 400) {
              fail(name, "HTTP " + (response?.status() ?? "no response"));
              continue;
            }

            const hero = page.locator('[data-hero-variant="editorial-marketplace"]');
            await hero.waitFor({ state: "visible", timeout: 10000 });
            const attributes = await hero.evaluate((node) => ({
              state: node.getAttribute("data-hero-state"),
              theme: node.getAttribute("data-theme"),
              heading: node.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim() || "",
              eyebrow: node.querySelector(".renxt-anatomy-copy .eyebrow")?.textContent?.trim() || "",
              columns: getComputedStyle(node.querySelector(".renxt-anatomy-layout")).gridTemplateColumns.trim().split(" ").filter(Boolean).length,
            }));
            if (attributes.state !== state || attributes.theme !== theme) fail(name, "hero state/theme did not match URL");
            if (!attributes.heading.includes("See the property.") || !attributes.heading.includes("Understand the investment.")) fail(name, "approved headline missing: " + attributes.heading);
            if (attributes.eyebrow.toLowerCase() !== "go beyond the listing") fail(name, "approved eyebrow mismatch: " + attributes.eyebrow);

            const layerButtons = hero.locator(".renxt-anatomy-layer");
            if (await layerButtons.count() !== 3) fail(name, "expected three selectable evidence cards");
            if (state === "loading" && await hero.locator('[aria-busy="true"]').count() === 0) fail(name, "loading state has no aria-busy region");
            if (state === "empty" && await hero.locator('[role="status"]').count() === 0) fail(name, "empty state has no status region");
            if (state === "error" && await hero.locator('[role="alert"]').count() === 0) fail(name, "error state has no alert region");
            if (await hero.locator('form[role="search"][action="/properties"]').count() !== 1) fail(name, "marketplace search route missing");
            if (await hero.locator('.renxt-category-link[href*="type="]').count() !== 3) fail(name, "expected three supported property-type paths");
            const discoveryTabs = page.locator('.home-discovery__option[role="tab"]');
            if (await discoveryTabs.count() !== 3) fail(name, "expected three selectable Property Discovery tabs");
            if (await page.locator('.home-discovery__selector[role="tablist"]').count() !== 1) fail(name, "Property Discovery tab list is missing");
            if (await page.locator(".home-discovery__image").count() !== 1) fail(name, "one active illustrative category image is missing");
            if (await discoveryTabs.first().getAttribute("aria-selected") !== "true") fail(name, "Residential should be the initial selected category");
            if (await page.locator(".home-discovery__action").getAttribute("href") !== "/properties?type=Residential") fail(name, "initial category CTA should lead to the Residential route");
            if (await page.locator(".home-review-item").count() !== 4) fail(name, "four investment information areas are missing");
            if (await page.locator(".home-process-step").count() !== 4) fail(name, "four-stage Renxt process is missing");
            if (await page.locator(".home-route-card").count() !== 2) fail(name, "investor and owner/agent pathways are missing");
            if (await page.locator(".home-faq__item").count() !== 4) fail(name, "homepage FAQ accordions are missing");
            if (await page.locator(".home-close").count() !== 1) fail(name, "final conversion section is missing");
            if (await hero.locator(".renxt-asset-orbit").count() !== 1) fail(name, "dotted orbit missing");
            if (await hero.locator(".renxt-slider-toggle").count() !== 1) fail(name, "carousel pause/play control missing");
            if (await hero.locator(".renxt-asset-canvas__photo").count() !== 3) fail(name, "three separate image slides are not rendered");
            const activeCanvas = hero.locator(".renxt-asset-canvas");
            const photoGeometry = await hero.locator(".renxt-asset-canvas__slides").evaluate((node) => {
              const rect = node.getBoundingClientRect();
              const matrix = new DOMMatrixReadOnly(getComputedStyle(node).transform);
              const angle = Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
              return { width: Math.round(rect.width), height: Math.round(rect.height), angle };
            });
            if (photoGeometry.angle > -2) fail(name, "the architectural image plane is not visibly tilted: " + JSON.stringify(photoGeometry));
            if (photoGeometry.width >= photoGeometry.height * 1.2) fail(name, "the image plane is still too landscape-shaped: " + JSON.stringify(photoGeometry));
            const activeLayer = await activeCanvas.getAttribute("data-active-layer");
            const activeImage = await hero.locator(".renxt-asset-canvas__photo.is-active").getAttribute("data-slide");
            if (activeLayer !== "property" || activeImage !== "property") fail(name, "initial slide image and active evidence card are out of sync");

            if (viewport === "mobile" && state === "ideal") {
              const mobileCanvas = page.locator(".renxt-hero-canvas[data-viewport='mobile']");
              const width = await mobileCanvas.evaluate((node) => Math.round(node.getBoundingClientRect().width));
              const columns = await hero.locator(".renxt-anatomy-layout").evaluate((node) => getComputedStyle(node).gridTemplateColumns.trim().split(" ").filter(Boolean).length);
              if (width > 390 || columns !== 1) fail(name, "review mobile canvas did not reflow to one column: " + width + "px / " + columns + " columns");
            }

            result.combinationsChecked += 1;
            if (state === "ideal") {
              await waitForAnimations(hero);
              const suffix = viewport === "mobile" ? "mobile-canvas" : "desktop";
              const file = path.join(OUTPUT_DIR, "editorial-" + theme + "-" + suffix + ".png");
              await hero.screenshot({ path: file });
              result.screenshots.push(path.basename(file));
            }
          } catch (error) {
            fail(name, error.message);
          }
        }
      }
    }

    try {
      await page.goto(reviewUrl("ideal", "light", "desktop"), { waitUntil: "networkidle" });
      const buttons = page.locator(".renxt-anatomy-layer");
      const expected = ["property", "interest", "documents"];
      for (let index = 0; index < expected.length; index += 1) {
        await buttons.nth(index).click();
        const pressed = await buttons.nth(index).getAttribute("aria-pressed");
        const active = await page.locator("#renxt-anatomy-art").getAttribute("data-active-layer");
        const activeImage = await page.locator(".renxt-asset-canvas__photo.is-active").getAttribute("data-slide");
        if (pressed !== "true" || active !== expected[index] || activeImage !== expected[index]) {
          fail("Evidence card " + expected[index], "selection/image did not update: " + pressed + " / " + active + " / " + activeImage);
        }
      }
      result.interactionChecks.push({
        name: "All three evidence cards update selection and the matching hero image",
        passed: !result.failures.some((entry) => entry.name.startsWith("Evidence card")),
      });

      const faqSummary = page.locator(".home-faq__item summary").first();
      await faqSummary.click();
      const faqOpened = await page.locator(".home-faq__item").first().evaluate((node) => node.open);
      await faqSummary.click();
      const faqClosed = !(await page.locator(".home-faq__item").first().evaluate((node) => node.open));
      if (!faqOpened || !faqClosed) fail("Homepage FAQ disclosure", "native FAQ disclosure did not open and close");
      result.interactionChecks.push({
        name: "Homepage FAQ items open and close with native disclosure controls",
        passed: faqOpened && faqClosed,
      });

      const txInput = page.locator(".home-transaction #transaction-id");
      await txInput.fill("QA-ONLY-NOT-A-REAL-ID");
      await page.locator(".home-transaction .form-actions button").click();
      const txMessage = await page.locator(".home-transaction .form-message").textContent();
      if (!txMessage?.includes("not connected") || !txMessage.includes("No record was requested or verified")) {
        fail("Homepage transaction form", "preview form did not show the safe disconnected message");
      }
      result.interactionChecks.push({
        name: "Homepage Transaction ID lookup remains a local non-verifying preview",
        passed: Boolean(txMessage?.includes("not connected") && txMessage.includes("No record was requested or verified")),
      });

      const discoveryTabs = page.locator('.home-discovery__option[role="tab"]');
      await discoveryTabs.nth(1).click();
      const commercialSelected = await discoveryTabs.nth(1).getAttribute("aria-selected");
      const commercialPanel = await page.locator(".home-discovery__detail-copy h3").textContent();
      const commercialHref = await page.locator(".home-discovery__action").getAttribute("href");
      const commercialImage = await page.locator(".home-discovery__image").getAttribute("class");
      if (commercialSelected !== "true" || commercialPanel !== "Commercial" ||
          commercialHref !== "/properties?type=Commercial" || !commercialImage?.includes("commercial")) {
        fail("Property Discovery commercial selection", "tab, image, panel and CTA did not update together");
      }
      await discoveryTabs.nth(1).press("ArrowRight");
      const hospitalitySelected = await discoveryTabs.nth(2).getAttribute("aria-selected");
      const hospitalityPanel = await page.locator(".home-discovery__detail-copy h3").textContent();
      const hospitalityFocus = await page.evaluate(() => document.activeElement?.id);
      if (hospitalitySelected !== "true" || hospitalityPanel !== "Hospitality" ||
          hospitalityFocus !== "home-discovery-tab-hospitality") {
        fail("Property Discovery arrow-key selection", "ArrowRight did not select and focus the next tab");
      }
      await discoveryTabs.nth(2).press("Home");
      const residentialSelected = await discoveryTabs.nth(0).getAttribute("aria-selected");
      const residentialHref = await page.locator(".home-discovery__action").getAttribute("href");
      if (residentialSelected !== "true" || residentialHref !== "/properties?type=Residential") {
        fail("Property Discovery Home-key selection", "Home did not return selection and CTA to Residential");
      }
      result.interactionChecks.push({
        name: "Property Discovery updates image, panel and route; tabs support arrow keys and Home",
        passed: !result.failures.some((entry) => entry.name.startsWith("Property Discovery")),
      });

      await buttons.nth(0).focus();
      await buttons.nth(1).press("Enter");
      if (await page.locator("#renxt-anatomy-art").getAttribute("data-active-layer") !== "interest") {
        fail("Keyboard carousel selection", "Enter did not activate the focused interest card");
      }
      await buttons.nth(2).press("Space");
      if (await page.locator("#renxt-anatomy-art").getAttribute("data-active-layer") !== "documents") {
        fail("Keyboard carousel selection", "Space did not activate the focused documents card");
      }
      result.interactionChecks.push({
        name: "Evidence cards can be selected with Enter and Space",
        passed: !result.failures.some((entry) => entry.name === "Keyboard carousel selection"),
      });
    } catch (error) {
      fail("Evidence card interaction", error.message);
    }

    try {
      await page.goto(reviewUrl("ideal", "light", "desktop"), { waitUntil: "networkidle" });
      const canvas = page.locator(".renxt-asset-canvas");
      const toggle = page.locator(".renxt-slider-toggle");
      if (await canvas.getAttribute("data-autoplay") !== "false") fail("Review mode should pause autoplay", "review preview started moving automatically");
      await toggle.click();
      if (await canvas.getAttribute("data-autoplay") !== "true") fail("Carousel play control", "play did not enable automatic rotation");
      await toggle.click();
      if (await canvas.getAttribute("data-autoplay") !== "false") fail("Carousel pause control", "pause did not stop automatic rotation");
      result.interactionChecks.push({
        name: "Automatic slide rotation has an accessible pause/play control",
        passed: !result.failures.some((entry) => entry.name.startsWith("Carousel") || entry.name.includes("Review mode")),
      });
      await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
      const before = await page.locator(".renxt-asset-canvas").getAttribute("data-active-layer");
      await page.waitForTimeout(7000);
      const after = await page.locator(".renxt-asset-canvas").getAttribute("data-active-layer");
      if (before === after) fail("Automatic slide rotation", "public hero did not advance to another slide");
      result.interactionChecks.push({
        name: "Public hero advances to the next image while autoplay is enabled",
        passed: before !== after,
        detail: before + " -> " + after,
      });
    } catch (error) {
      fail("Carousel autoplay/pause interaction", error.message);
    }

    try {
      await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
      const input = page.locator("#renxt-property-search");
      await input.fill("villa");
      await page.locator(".renxt-discovery-search button").click();
      await page.waitForURL(/\/properties\?q=villa/);
      const searchMessage = await page.locator("body").textContent();
      if (!searchMessage?.includes("You searched for") || !searchMessage.includes("search are not connected")) {
        fail("Marketplace search handoff", "the destination did not explain the disconnected search preview");
      }

      await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
      await page.locator('.renxt-category-link[href*="Hospitality"]').click();
      await page.waitForURL(/\/properties\?type=Hospitality/);
      if (!((await page.locator("body").textContent()) || "").includes("Hospitality")) {
        fail("Property type handoff", "selected property type was not carried to the marketplace");
      }
      result.interactionChecks.push({
        name: "Search and property-type paths carry the selection into the honest marketplace empty state",
        passed: !result.failures.some((entry) => entry.name === "Marketplace search handoff" || entry.name === "Property type handoff"),
      });
    } catch (error) {
      fail("Marketplace handoff interaction", error.message);
    }

    try {
      const viewportResults = [];
      for (const width of widthsToCheck) {
        const height = width >= 1920 ? 1080 : width >= 1648 ? 928 : width <= 680 ? 844 : width <= 1024 ? 768 : 900;
        await page.setViewportSize({ width, height });
        await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
        const metrics = await page.evaluate(() => {
          const hero = document.querySelector(".renxt-hero");
          const header = document.querySelector(".site-header");
          const layout = document.querySelector(".renxt-anatomy-layout");
          const scene = document.querySelector(".renxt-asset-canvas");
          const cards = [...document.querySelectorAll(".renxt-anatomy-layer")];
          const discoveryImage = document.querySelector(".home-discovery__image");
          const discoverySelector = document.querySelector(".home-discovery__selector");
          const discoveryTabs = [...document.querySelectorAll(".home-discovery__option")];
          return {
            viewport: window.innerWidth,
            viewportHeight: window.innerHeight,
            document: document.documentElement.scrollWidth,
            headerBottom: Math.round(header?.getBoundingClientRect().bottom || 0),
            heroBottom: Math.round(hero?.getBoundingClientRect().bottom || 0),
            heroHeight: Math.round(hero?.getBoundingClientRect().height || 0),
            columns: getComputedStyle(layout).gridTemplateColumns.trim().split(" ").filter(Boolean).length,
            cards: cards.length,
            smallestCard: cards.length ? Math.round(Math.min(...cards.map((card) => card.getBoundingClientRect().height))) : 0,
            sceneWidth: Math.round(scene?.getBoundingClientRect().width || 0),
            discoveryTabCount: discoveryTabs.length,
            discoverySelectorPosition: discoverySelector ? getComputedStyle(discoverySelector).position : "missing",
            discoveryImageBottom: Math.round(discoveryImage?.getBoundingClientRect().bottom || 0),
            discoveryTabsTop: discoveryTabs.length ? Math.round(Math.min(...discoveryTabs.map((tab) => tab.getBoundingClientRect().top))) : 0,
            smallestDiscoveryTab: discoveryTabs.length ? Math.round(Math.min(...discoveryTabs.map((tab) => tab.getBoundingClientRect().height))) : 0,
          };
        });
        viewportResults.push(metrics);
        result.viewportChecks.push(metrics);
        const expectedColumns = width > 1100 ? 2 : 1;
        if (metrics.document > metrics.viewport + 1) fail("Responsive width " + width, JSON.stringify(metrics));
        if (metrics.columns !== expectedColumns) fail("Hero layout breakpoint " + width, JSON.stringify(metrics));
        if (metrics.cards !== 3) fail("Evidence cards at " + width, JSON.stringify(metrics));
        if (metrics.discoveryTabCount !== 3) fail("Property Discovery tabs at " + width, JSON.stringify(metrics));
        if (width <= 650 && metrics.discoverySelectorPosition !== "static") fail("Property Discovery mobile tabs at " + width, JSON.stringify(metrics));
        if (width > 650 && metrics.discoverySelectorPosition !== "absolute") fail("Property Discovery desktop tabs at " + width, JSON.stringify(metrics));
        if (width <= 650 && metrics.discoveryTabsTop < metrics.discoveryImageBottom) fail("Property Discovery mobile tabs overlap image at " + width, JSON.stringify(metrics));
        if (width <= 640 && metrics.smallestDiscoveryTab < 44) fail("Property Discovery tap target at " + width, JSON.stringify(metrics));
        if (width > 1100 && metrics.heroBottom > metrics.viewportHeight + 1) {
          fail("Desktop hero exceeds the first viewport at " + width + "px", JSON.stringify(metrics));
        }
        if (width <= 640 && metrics.smallestCard < 44) fail("Touch target at " + width, JSON.stringify(metrics));
      }
      result.interactionChecks.push({
        name: "Responsive layout, no horizontal overflow, desktop first-screen fit and mobile tap targets",
        passed: viewportResults.every((metrics) => metrics.document <= metrics.viewport + 1 &&
          metrics.columns === (metrics.viewport > 1100 ? 2 : 1) && metrics.cards === 3 &&
          metrics.discoveryTabCount === 3 &&
          metrics.discoverySelectorPosition === (metrics.viewport <= 650 ? "static" : "absolute") &&
          (metrics.viewport > 650 || metrics.discoveryTabsTop >= metrics.discoveryImageBottom) &&
          (metrics.viewport > 640 || metrics.smallestCard >= 44) &&
          (metrics.viewport > 640 || metrics.smallestDiscoveryTab >= 44) &&
          (metrics.viewport <= 1100 || metrics.heroBottom <= metrics.viewportHeight + 1)),
        detail: JSON.stringify(viewportResults),
      });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
      const mobileCaption = await page.locator(".renxt-asset-canvas").evaluate((scene) => {
        const caption = scene.querySelector(".renxt-asset-canvas__caption")?.getBoundingClientRect();
        const firstCard = scene.querySelector(".renxt-anatomy-layer")?.getBoundingClientRect();
        return {
          captionPresent: Boolean(caption && caption.width > 0 && caption.height > 0),
          captionBottom: caption ? Math.round(caption.bottom) : 0,
          firstCardTop: firstCard ? Math.round(firstCard.top) : 0,
          overlaps: Boolean(caption && firstCard && caption.bottom > firstCard.top),
        };
      });
      if (!mobileCaption.captionPresent || mobileCaption.overlaps) {
        fail("Mobile illustrative disclaimer visibility", JSON.stringify(mobileCaption));
      }
      result.interactionChecks.push({
        name: "Illustrative property disclaimer remains visible above the mobile evidence cards",
        passed: mobileCaption.captionPresent && !mobileCaption.overlaps,
        detail: JSON.stringify(mobileCaption),
      });

      const mobileShot = path.join(OUTPUT_DIR, "editorial-actual-mobile-390.png");
      await page.screenshot({ path: mobileShot });
      result.screenshots.push(path.basename(mobileShot));
    } catch (error) {
      fail("Responsive viewport sweep", error.message);
    }

    try {
      const reduced = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
      const reducedPage = await reduced.newPage();
      await reducedPage.goto(reviewUrl("loading", "light", "desktop"), { waitUntil: "networkidle" });
      const spinner = await reducedPage.locator(".renxt-asset-state__mark").evaluate((node) => ({
        animation: getComputedStyle(node).animationName,
        active: node.getAnimations().filter((animation) => animation.playState === "running").length,
      }));
      const spinnerPassed = spinner.animation === "none" && spinner.active === 0;
      if (!spinnerPassed) fail("Reduced-motion loading state", JSON.stringify(spinner));
      result.interactionChecks.push({ name: "Reduced motion removes the loading spinner loop", passed: spinnerPassed, detail: JSON.stringify(spinner) });

      await reducedPage.goto(BASE_URL + "/", { waitUntil: "networkidle" });
      await reducedPage.waitForFunction(() => document.querySelector(".renxt-asset-canvas")?.getAttribute("data-autoplay") === "false");
      const motion = await reducedPage.locator(".renxt-asset-canvas").evaluate((node) => ({
        autoplay: node.getAttribute("data-autoplay"),
        orbitAnimation: getComputedStyle(node.querySelector(".renxt-asset-orbit")).animationName,
        active: node.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running").length,
      }));
      const passed = motion.autoplay === "false" && motion.orbitAnimation === "none" && motion.active === 0;
      if (!passed) fail("Reduced motion", JSON.stringify(motion));
      result.interactionChecks.push({ name: "Reduced-motion preference disables autoplay and orbit rotation", passed, detail: JSON.stringify(motion) });
      await reduced.close();
    } catch (error) {
      fail("Reduced motion", error.message);
    }

    try {
      for (const theme of themes) {
        await page.goto(reviewUrl("ideal", theme, "desktop"), { waitUntil: "networkidle" });
        const values = await page.locator(".renxt-hero-theme").evaluate((root) => {
          const rgb = (value) => value.slice(value.indexOf("(") + 1, value.indexOf(")")).split(",").slice(0, 3).map((part) => Number(part.trim()));
          const h1 = root.querySelector("h1");
          const lead = root.querySelector(".renxt-anatomy-lead");
          const button = root.querySelector(".renxt-anatomy-actions .button");
          return {
            background: rgb(getComputedStyle(root.querySelector(".renxt-hero")).backgroundColor),
            heading: rgb(getComputedStyle(h1).color),
            body: rgb(getComputedStyle(lead).color),
            buttonBackground: rgb(getComputedStyle(button).backgroundColor),
            buttonText: rgb(getComputedStyle(button).color),
          };
        });
        const headingRatio = contrast(values.heading, values.background);
        const bodyRatio = contrast(values.body, values.background);
        const buttonRatio = contrast(values.buttonText, values.buttonBackground);
        const passed = headingRatio >= 4.5 && bodyRatio >= 4.5 && buttonRatio >= 4.5;
        if (!passed) fail("Contrast " + theme, JSON.stringify({ headingRatio, bodyRatio, buttonRatio }));
        result.interactionChecks.push({ name: "Heading, body and primary action contrast (" + theme + ")", passed, detail: JSON.stringify({ headingRatio, bodyRatio, buttonRatio }) });
      }
    } catch (error) {
      fail("Contrast checks", error.message);
    }

    await page.setViewportSize({ width: 1648, height: 928 });
    await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(450);
    const homepageViewportShot = path.join(OUTPUT_DIR, "homepage-first-screen-1648x928.png");
    await page.screenshot({ path: homepageViewportShot });
    result.screenshots.push(path.basename(homepageViewportShot));

    // Full homepage review captures: inspect the complete public page, not only the hero.
    const homepageScreens = [
      { width: 1440, height: 900, name: "homepage-full-desktop-1440.png", fullPage: true },
      { width: 390, height: 844, name: "homepage-full-mobile-390.png", fullPage: true },
    ];
    for (const capture of homepageScreens) {
      await page.setViewportSize({ width: capture.width, height: capture.height });
      await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
      await page.screenshot({
        path: path.join(OUTPUT_DIR, capture.name),
        fullPage: capture.fullPage,
      });
      result.screenshots.push(capture.name);
    }

    const pageWidths = [320, 390, 650, 768, 850, 900, 1024, 1050, 1180, 1280, 1440, 1648, 1920];
    result.homepageLayoutChecks = [];
    for (const width of pageWidths) {
      await page.setViewportSize({ width, height: width <= 650 ? 844 : width <= 1024 ? 768 : 900 });
      await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
      const layout = await page.evaluate(() => {
        const selectors = [
          ".site-header",
          ".renxt-hero",
          ".home-discovery",
          ".home-understanding",
          ".home-process",
          ".home-transaction",
          ".home-pathways",
          ".home-close",
          ".site-footer",
        ];
        const sections = selectors.map((selector) => {
          const node = document.querySelector(selector);
          if (!node) return { selector, present: false };
          const rect = node.getBoundingClientRect();
          const styles = getComputedStyle(node);
          return {
            selector,
            present: true,
            top: Math.round(rect.top + window.scrollY),
            height: Math.round(rect.height),
            width: Math.round(rect.width),
            scrollWidth: node.scrollWidth,
            clientWidth: node.clientWidth,
            background: styles.backgroundColor,
            heading: node.querySelector("h1,h2")?.textContent?.replace(/\s+/g, " ").trim().slice(0, 100) || "",
          };
        });
        return {
          viewport: window.innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          pageHeight: document.documentElement.scrollHeight,
          sections,
          brokenImages: [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.currentSrc || img.src),
        };
      });
      result.homepageLayoutChecks.push(layout);
      if (layout.documentWidth > width + 1) fail("Homepage horizontal overflow " + width, JSON.stringify(layout));
      for (const section of layout.sections) {
        if (!section.present) fail("Homepage section missing " + section.selector, "Expected a complete homepage section.");
        if (section.present && section.selector !== ".renxt-hero" && section.scrollWidth > section.clientWidth + 1) {
          fail("Homepage section internal overflow " + width + " / " + section.selector, JSON.stringify(section));
        }
      }
      if (layout.brokenImages.length) fail("Homepage broken image assets " + width, JSON.stringify(layout.brokenImages));
    }

    await page.setViewportSize({ width: 1648, height: 928 });
    await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(450);
    const desktopViewportShot = path.join(OUTPUT_DIR, "homepage-hero-1648x928.png");
    await page.screenshot({ path: desktopViewportShot });
    result.screenshots.push(path.basename(desktopViewportShot));

    result.summary = {
      combinationsChecked: result.combinationsChecked,
      combinationsExpected: states.length * themes.length * canvases.length,
      viewportWidthsChecked: result.viewportChecks.length,
      failures: result.failures.length,
      browserErrors: result.browserErrors.length,
      assetFailures: result.assetFailures.length,
      interactionChecks: result.interactionChecks.length,
      homepageLayoutWidthsChecked: result.homepageLayoutChecks.length,
      screenshots: result.screenshots.length,
      allChecksPassed: result.failures.length === 0 && result.browserErrors.length === 0 && result.assetFailures.length === 0 &&
        result.combinationsChecked === states.length * themes.length * canvases.length &&
        result.viewportChecks.length === widthsToCheck.length &&
        result.homepageLayoutChecks.length === pageWidths.length,
    };
    fs.writeFileSync(path.join(OUTPUT_DIR, "hero-preview-report.json"), JSON.stringify(result, null, 2));
    console.log("\nEDITORIAL MARKETPLACE HERO QA\n" + JSON.stringify(result.summary, null, 2));
    if (!result.summary.allChecksPassed) process.exitCode = 1;
    await page.close();
    await context.close();
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  result.failures.push({ name: "Runner", detail: error.message });
  result.summary = { allChecksPassed: false, failures: result.failures.length };
  fs.writeFileSync(path.join(OUTPUT_DIR, "hero-preview-report.json"), JSON.stringify(result, null, 2));
  console.error(error);
  process.exitCode = 1;
});
