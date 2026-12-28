import console from "node:console";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

// The Airsay mark in public/vosio-logo.svg is the only source; PWA icons are full-bleed so masks never show corners.
const mark = (await readFile(resolve("public/vosio-logo.svg"), "utf8")).trim();
const fullBleed = mark.replace(/ rx="23"/u, "");
const targets = [
  ...[180, 192, 512].map((size) => ({ path: `public/icons/vosio-${size}.png`, size, svg: fullBleed })),
  ...[16, 32, 48, 128].map((size) => ({ path: `extension/icons/icon-${size}.png`, size, svg: mark }))
];

const browser = await chromium.launch();
try {
  for (const { path, size, svg } of targets) {
    const page = await browser.newPage({ viewport: { height: size, width: size } });
    await page.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
    await page.screenshot({ omitBackground: true, path: resolve(path) });
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(`Generated ${targets.length} brand icons.`);
