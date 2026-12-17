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
