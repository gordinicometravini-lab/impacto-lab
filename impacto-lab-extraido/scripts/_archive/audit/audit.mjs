import { chromium } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';
const OUTPUT_DIR = '.playwright-mcp';

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'mobile', width: 390, height: 844 },
];

async function auditViewport(browser, viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    consoleErrors.push(`PageError: ${err.message}`);
  });

  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1500);

  // Slow scroll to trigger motion animations & lazy content
  await page.evaluate(async () => {
    const distance = 400;
    const delay = 120;
    const height = document.body.scrollHeight;
    const steps = Math.ceil(height / distance);
    for (let i = 0; i < steps; i++) {
      window.scrollTo(0, i * distance);
      await new Promise((r) => setTimeout(r, delay));
    }
    window.scrollTo(0, document.body.scrollHeight);
  });

  await page.waitForTimeout(1200);

  // DOM / computed style audit
  const audit = await page.evaluate(() => {
    const html = document.documentElement;
    const body = document.body;

    const getCS = (el) => window.getComputedStyle(el);
    const bodyCS = getCS(body);

    const h1 = document.querySelector('h1');
    const h2s = document.querySelectorAll('h2');
    const p = document.querySelector('p');

    const scrollWidth = html.scrollWidth;
    const clientWidth = html.clientWidth;
    const hasOverflow = scrollWidth > clientWidth + 1;

    // Find overflowing elements beyond viewport
    const overflowEls = [];
    const all = document.querySelectorAll('body *');
    for (const el of all) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > clientWidth + 2 || r.left < -2)) {
        // Ignore intentionally transform-offset phrases (will-change transforms)
        const cs = getCS(el);
        overflowEls.push({
          tag: el.tagName,
          class: (el.className.baseVal ?? el.className ?? '').toString().slice(0, 120),
          rect: { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) },
          transform: cs.transform?.slice(0, 80),
          overflowX: cs.overflowX,
        });
        if (overflowEls.length >= 12) break;
      }
    }

    // Check image loading
    const images = Array.from(document.querySelectorAll('img')).map((img) => ({
      src: (img.getAttribute('src') || '').slice(0, 90),
      alt: img.getAttribute('alt'),
      naturalWidth: img.naturalWidth,
      complete: img.complete,
      failed: img.complete && img.naturalWidth === 0,
    }));

    // Welcome typography check
    const fontFamilyBody = bodyCS.fontFamily;
    const fontFamilyH1 = h1 ? getCS(h1).fontFamily : null;
    const fontFamilyH2 = h2s.length ? getCS(h2s[0]).fontFamily : null;
    const fontFamilyP = p ? getCS(p).fontFamily : null;

    const isSerif = (ff) => ff && /serif/i.test(ff) && !/sans-serif/i.test(ff);

    return {
      hasOverflow,
      scrollWidth,
      clientWidth,
      fontFamilyBody,
      fontFamilyH1,
      fontFamilyH2Sample: h2s.length > 1 ? Array.from(h2s).slice(0, 3).map((h) => getCS(h).fontFamily) : fontFamilyH2,
      fontFamilyP,
      bodyIsSerif: isSerif(fontFamilyBody),
      h1IsSans: h1 ? !isSerif(fontFamilyH1) : null,
      pIsSans: p ? !isSerif(fontFamilyP) : null,
      bgColorBody: bodyCS.backgroundColor,
      bgColorHtml: getCS(html).backgroundColor,
      colorBody: bodyCS.color,
      images,
      overflowEls,
      pageHeight: document.body.scrollHeight,
      accents: {
        '--bg': getCS(html).getPropertyValue('--bg').trim(),
        '--fg': getCS(html).getPropertyValue('--fg').trim(),
        '--accent': getCS(html).getPropertyValue('--accent').trim(),
        '--bg-subtle': getCS(html).getPropertyValue('--bg-subtle').trim(),
        '--muted': getCS(html).getPropertyValue('--muted').trim(),
      },
    };
  });

  // Screenshot full page
  const shotPath = `${OUTPUT_DIR}/audit-${viewport.name}-${viewport.width}x${viewport.height}.png`;
  await page.screenshot({ path: shotPath, fullPage: true });

  // Screenshot of Tempo area specifically (mid scroll)
  await page.evaluate(() => {
    const el = document.querySelector('main') || document.body;
    window.scrollTo(0, document.body.scrollHeight / 3);
  });
  await page.waitForTimeout(600);
  const midShot = `${OUTPUT_DIR}/audit-${viewport.name}-mid.png`;
  await page.screenshot({ path: midShot, fullPage: false });

  await context.close();

  return { viewport, audit, consoleErrors, shotPath, midShot };
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const results = [];

  for (const vp of VIEWPORTS) {
    try {
      const r = await auditViewport(browser, vp);
      results.push(r);
      console.log(`\n=== ${vp.name} (${vp.width}x${vp.height}) ===`);
      console.log(`Overflow: ${r.audit.hasOverflow} (scrollW=${r.audit.scrollWidth} clientW=${r.audit.clientWidth})`);
      console.log(`Body font: ${r.audit.fontFamilyBody} | Serif? ${r.audit.bodyIsSerif}`);
      console.log(`H1 font: ${r.audit.fontFamilyH1}`);
      console.log(`H2 fonts: ${JSON.stringify(r.audit.fontFamilyH2Sample)}`);
      console.log(`P font: ${r.audit.fontFamilyP} | Sans? ${r.audit.pIsSans}`);
      console.log(`BG body: ${r.audit.bgColorBody} | FG/color: ${r.audit.colorBody}`);
      console.log(`Vars: ${JSON.stringify(r.audit.accents)}`);
      console.log(`Images: ${JSON.stringify(r.audit.images)}`);
      console.log(`Overflow els: ${JSON.stringify(r.audit.overflowEls.slice(0, 4))}`);
      console.log(`Console errors (${r.consoleErrors.length}): ${r.consoleErrors.slice(0, 4).join(' | ')}`);
      console.log(`Shot: ${r.shotPath}`);
    } catch (e) {
      console.error(`Error in ${vp.name}:`, e.message);
    }
  }

  await browser.close();
  console.log('\nDone.');
}

main().catch(console.error);
