// Simulates the checks Facebook's Sharing Debugger runs on the <head>:
// required og:* tags, absolute URLs, and a crawlable og:image whose
// declared type/size match the real file. Run: node tests/verify-social-meta.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const siteBase = "https://rutaabali3.github.io/PUBG/";

function meta(html, attr, key) {
  const match = html.match(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*content="([^"]*)"`, "i"))
    || html.match(new RegExp(`<meta[^>]*content="([^"]*)"[^>]*${attr}="${key}"`, "i"));
  return match ? match[1] : null;
}

// Read width/height from a JPEG's SOF0/SOF2 segment (no dependencies).
function jpegSize(file) {
  const buf = fs.readFileSync(file);
  assert.equal(buf[0], 0xff, "og:image is not a JPEG (missing FFD8)");
  assert.equal(buf[1], 0xd8, "og:image is not a JPEG (missing FFD8)");
  let offset = 2;
  while (offset < buf.length - 9) {
    if (buf[offset] !== 0xff) { offset++; continue; }
    const marker = buf[offset + 1];
    if ([0xc0, 0xc1, 0xc2].includes(marker)) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7), bytes: buf.length };
    }
    offset += 2 + buf.readUInt16BE(offset + 2);
  }
  throw new Error("Could not find JPEG SOF segment in " + file);
}

for (const page of ["index.html", "detail.html"]) {
  const html = fs.readFileSync(path.join(root, page), "utf8");
  const head = html.split("</head>")[0];
  const og = key => meta(head, "property", "og:" + key);
  const tw = key => meta(head, "name", "twitter:" + key);

  // Tags Facebook requires / warns about when missing.
  for (const key of ["title", "type", "url", "description", "image"]) {
    assert.ok(og(key), `${page}: missing og:${key}`);
  }
  assert.equal(og("type"), "website", `${page}: og:type should be "website"`);
  assert.ok(meta(head, "name", "description"), `${page}: missing meta description`);

  // og:url must be absolute, HTTPS, and match the canonical link.
  assert.match(og("url"), /^https:\/\//, `${page}: og:url must be an absolute https URL`);
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/);
  assert.ok(canonical && canonical[1] === og("url"), `${page}: og:url must equal rel=canonical`);

  // og:image must be an absolute HTTPS URL to a real, crawlable file.
  assert.match(og("image"), /^https:\/\//, `${page}: og:image must be an absolute https URL (relative URLs fail the debugger)`);
  assert.equal(og("image"), og("image:secure_url"), `${page}: og:image:secure_url must match og:image`);
  assert.ok(og("image").startsWith(siteBase), `${page}: og:image must live under ${siteBase}`);
  const imagePath = path.join(root, decodeURIComponent(new URL(og("image")).pathname).replace(/^\/PUBG\//, ""));
  assert.ok(fs.existsSync(imagePath), `${page}: og:image file not found: ${imagePath}`);

  // Declared image metadata must match the actual file, within Facebook's limits.
  const { width, height, bytes } = jpegSize(imagePath);
  assert.equal(og("image:type"), "image/jpeg", `${page}: og:image:type must be image/jpeg`);
  assert.equal(Number(og("image:width")), width, `${page}: og:image:width ${og("image:width")} != actual ${width}`);
  assert.equal(Number(og("image:height")), height, `${page}: og:image:height ${og("image:height")} != actual ${height}`);
  assert.ok(width >= 200 && height >= 200, `${page}: og:image must be at least 200x200 (is ${width}x${height})`);
  assert.ok(bytes < 8 * 1024 * 1024, `${page}: og:image must be under 8MB (is ${bytes} bytes)`);

  // Twitter falls back to Open Graph, but explicit tags keep every validator green.
  assert.equal(tw("card"), "summary_large_image", `${page}: twitter:card should be summary_large_image`);
  assert.equal(tw("image"), og("image"), `${page}: twitter:image must match og:image`);
  assert.equal(tw("title"), og("title"), `${page}: twitter:title must match og:title`);

  console.log(`${page}: og:url=${og("url")} og:image=${og("image")} (${width}x${height}, ${bytes} bytes) OK`);
}
console.log("All Facebook Sharing Debugger checks pass for index.html and detail.html.");
