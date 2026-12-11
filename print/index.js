const puppeteer = require("puppeteer");
const { path, url } = process.env;

async function exportResume() {
  if (path === undefined || path === "" || url === undefined || url === "") {
    throw new Error("Set path and url for PDF export");
  }
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROMIUM_PATH ?? "chromium",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path,
      format: "Letter",
      printBackground: process.env.printBackground !== "false",
      preferCSSPageSize: true,
      displayHeaderFooter: process.env.displayHeaderFooter !== "false",
      // The continuation heading is in the document so it only appears on page two.
      headerTemplate: "<div></div>",
      footerTemplate:
        '<div style="font-family:Arial;font-size:7px;width:100%;text-align:right;margin:0 48px">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
      margin: { top: ".55in", bottom: ".45in", left: ".78in", right: ".7in" },
    });
  } finally {
    await browser.close();
  }
}

exportResume().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
