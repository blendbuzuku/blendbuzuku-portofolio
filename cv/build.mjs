// Prints cv/cv.html to public/Blend_Buzuku_CV.pdf with the installed Chrome.
// Needs Playwright: node cv/build.mjs [path-to-playwright/index.mjs]
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = await import(process.argv[2] ? pathToFileURL(process.argv[2]).href : "playwright");

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(pathToFileURL(path.join(here, "cv.html")).href);
await page.pdf({
  path: path.join(here, "../public/Blend_Buzuku_CV.pdf"),
  format: "A4",
  preferCSSPageSize: true,
  printBackground: true,
});
await browser.close();
