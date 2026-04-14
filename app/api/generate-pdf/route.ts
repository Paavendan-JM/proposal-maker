import puppeteer from "puppeteer";
import chromium from "@sparticuz/chromium";

export async function POST(req: Request) {
  const data = await req.json();

  const browser = await puppeteer.launch({
    args: chromium.args,
    executablePath: await chromium.executablePath(),
    headless: true,
  });

  const page = await browser.newPage();

  const scopeHTML = data.scope
    .map((p: string) => `<li>${p}</li>`)
    .join("");

  const html = `
    <h1 style="color:#0B3D2E;">Proposal</h1>
    <p><b>Brand:</b> ${data.brandName}</p>
    <p><b>Plan:</b> ${data.planName}</p>

    <h3>Scope</h3>
    <ul>${scopeHTML}</ul>

    <h3>Pricing</h3>
    <p>Marketing: ${data.marketingCharges}</p>
    <p>Utility: ${data.utilityCharges}</p>
    <p>Service: ${data.servicesCharges}</p>
    <p><b>Final:</b> ${data.finalAmount}</p>
  `;

  await page.setContent(html);
  const pdf = await page.pdf({ format: "A4" });
  const bytes = new Uint8Array(pdf);

  await browser.close();

  return new Response(bytes, {
    headers: { "Content-Type": "application/pdf" },
  });
}