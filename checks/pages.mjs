import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pages, root } from "../src/pages.js";
import { sections, profile } from "../content.js";
const read = (path) => readFileSync(path, "utf8");
const map = read("sitemap.xml");
const home = read("index.html");
const graph = JSON.parse(
  home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
);
assert(
  graph["@graph"].some(
    (p) => p.name === profile.name && p.alternateName === "Om Mahajan",
  ),
);
assert.equal(home.match(/google-site-verification/g).length, 2);
for (const [path, , , order] of [[""], ...pages]) {
  const prefix = path ? path + "/" : "";
  const html = read(prefix + "index.html");
  assert(html.includes('<link rel="canonical" href="' + root + prefix + '">'));
  assert(map.includes("<loc>" + root + prefix + "</loc>"));
  assert(html.includes("MuiTypography-root") && html.includes(profile.name));
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  if (path) {
    const items = sections[path.split("/")[0]].items;
    for (const i of order)
      assert(html.includes(items[i].title.replaceAll("&", "&amp;")));
  }
}
console.log(
  "Verified pre-rendered page content, names, sitemap and canonicals.",
);

function words(html) {
  return html
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/).length;
}
const intro = home.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)[1];
const main = (name) =>
  read(name + "/index.html").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
const education = main("education");
const research = main("research");
const abstracts = main("research/abstracts");
assert(words(intro) <= 80);
assert(words(education) < 150);
assert(words(research) < 320);
assert(education.includes(sections.research.items[2].thesis));
const summaries = [
  ...research.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g),
];
assert.equal(summaries.length, sections.research.items.length);
for (const [, article] of summaries) {
  const links = [...article.matchAll(/href="([^"]+)"/g)];
  assert.equal(links.length, 1);
  const href = links[0][1];
  if (href === "/research/tractography/") continue;
  assert(href.startsWith("/research/abstracts/#"));
  assert(abstracts.includes('id="' + href.split("#")[1] + '"'));
}
console.log(
  "Intro, education and research word counts",
  words(intro),
  words(education),
  words(research),
);
