const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js/entries.js"), "utf8"), context);
const entries = context.window.PUBG_ENTRIES;
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const topics = [...html.matchAll(/detail\.html\?topic=([a-z0-9-]+)/g)].map(match => match[1]);
assert.ok(topics.length >= 18, "Expected links for all main and featured cards");
for (const topic of topics) assert.ok(entries[topic], "Missing entry: " + topic);
for (const [topic, entry] of Object.entries(entries)) {
  assert.ok(topics.includes(topic), "Entry not linked from homepage: " + topic);
  assert.ok(entry.title && entry.intro && entry.facts.length && entry.sections.length && entry.sources.length, "Incomplete entry: " + topic);
  assert.ok(entry.images.length >= 3, "Gallery too small: " + topic);
  for (const image of entry.images) {
    assert.ok(fs.existsSync(path.join(root, image.src)), "Missing image: " + image.src);
  }
  for (const [, url] of entry.sources) assert.match(url, /^https:\/\//);
}
console.log("Verified " + Object.keys(entries).length + " detail entries and " + topics.length + " card links.");
