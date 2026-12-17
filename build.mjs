import { createHash } from "node:crypto";
import { build } from "esbuild";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { root, pages } from "./src/pages.js";
const require = createRequire(import.meta.url);
const common = {
  bundle: true,
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
};
await build({
  ...common,
  entryPoints: ["src/server.jsx"],
  platform: "node",
  packages: "external",
  outfile: ".build/server.cjs",
});
const { render } = require("./.build/server.cjs");
const { metafile } = await build({
  ...common,
  entryPoints: ["src/client.jsx"],
  platform: "browser",
  format: "esm",
  minify: true,
  splitting: true,
  chunkNames: "[name]-[hash]",
  metafile: true,
  outdir: "ui",
  assetNames: "[name]",
  loader: { ".woff2": "file", ".woff": "file" },
  external: ["/assets/*"],
});
const revision = createHash("sha256");
for (const file of Object.keys(metafile.outputs).sort())
  revision.update(readFileSync(file));
const version = revision.digest("hex").slice(0, 12);
const home = readFileSync("src/home-head.html", "utf8");
const urls = [];
for (const [path, heading, description] of [[""], ...pages]) {
  const url = root + (path ? path + "/" : "");
  urls.push(url);
  const title = heading + " | Om Mahajan";
  const head = path
    ? `<meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${title}</title>
 <meta name="description" content="${description}">
 <link rel="canonical" href="${url}">
 <meta property="og:type" content="website">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${description}">
 <meta property="og:url" content="${url}">
 <meta property="og:image" content="${root}assets/choices.webp">
 <link rel="icon" href="/assets/mark.svg">`
    : home;
  const { html, styles } = render(path);
  if (path) mkdirSync(path, { recursive: true });
  writeFileSync(
    (path ? path + "/" : "") + "index.html",
    `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
${head}
<link rel="stylesheet" href="/ui/client.css?v=${version}">
${styles}
</head><body><div id="root" data-page="${path}">${html}</div>
<script type="module" src="/ui/client.js?v=${version}"></script></body></html>\n`,
  );
}
writeFileSync(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((url) => "  <url><loc>" + url + "</loc></url>").join("\n") +
    "\n</urlset>\n",
);
console.log(
  "Rendered",
  urls.length,
  "pages.",
  metafile.outputs["ui/client.js"].bytes,
  "bytes of JS",
);
