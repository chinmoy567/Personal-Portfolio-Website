/**
 * Generates a simple OG image (1200x630) as an SVG file.
 * Social platforms generally accept SVG, but for maximum compatibility
 * the owner should replace this with a proper PNG/JPG OG image.
 */
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#131B2B"/>
  <rect x="40" y="40" width="1120" height="550" rx="12" fill="#2F4A63" fill-opacity="0.3" stroke="#2F4A63" stroke-width="2"/>
  <text x="600" y="260" text-anchor="middle" fill="#CFEAE0" font-family="system-ui, sans-serif" font-weight="700" font-size="64">Chinmoy Sarkar</text>
  <text x="600" y="340" text-anchor="middle" fill="#5B91A3" font-family="system-ui, sans-serif" font-weight="500" font-size="32">Software Developer</text>
  <text x="600" y="420" text-anchor="middle" fill="#CFEAE0" font-family="system-ui, sans-serif" font-weight="400" font-size="24" fill-opacity="0.6">chinmoysarkar.com</text>
</svg>`;

writeFileSync(join(__dirname, "..", "public", "og.svg"), svg);
console.log("Generated public/og.svg");
