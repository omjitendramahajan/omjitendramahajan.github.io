// After editing content.js, run node --experimental-default-type=module generate-pages.mjs
import {mkdirSync, writeFileSync} from 'node:fs';
import {sections, profile} from './content.js';
import {fibrePlate} from './illustrations.js';

const root = 'https://omjitendramahajan.com/';
const pages = [
  ['research', 'Research', 'Om Mahajan’s neuroscience research at A*STAR and Imperial College London spans feeding behaviour, brain imaging and computational modelling.', [5,2,1,3,0,4]],
  ['education', 'Education and teaching', 'Om Mahajan studied biomedical engineering at Imperial College London. Explore his education in Singapore and London, teaching experience and awards.', [1,0,2,4,3,5]],
  ['projects', 'Projects', 'Explore Om Mahajan’s engineering and computing projects, from a wearable communication aid and a posture monitor to CodeBud and brain imaging analysis.', [1,3,2,0]],
  ['research/tractography', 'Mapping brain pathways with MRI and microscopy', 'Om Mahajan’s Imperial College London MEng thesis combines diffusion MRI and OCT microscopy to trace nerve fibres through crossing bundles.', [2]]
];
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const nav = Object.keys(sections).map(key => `<a href="/${key}/">${key[0].toUpperCase()+key.slice(1)}</a>`).join(' ');
for (const [path,heading,description,order] of pages) {
  const section = path.split('/')[0];
  const thesis = path.includes('/');
  const url = root + path + '/';
  const title = heading + ' | Om Mahajan';
  const articles = order.map(i => {
    const item = sections[section].items[i];
    const preview = section==='research' && i===2 && !thesis;
    const details = item.details.map(([key,value]) => `<h3>${esc(key)}</h3><p>${esc(value)}</p>`).join('\n');
    return `<article>
      <div class="context"><p>${esc(item.dates)}</p><p>${esc(item.role)}</p></div>
      <div>
        ${thesis ? fibrePlate() : `<h2>${esc(item.title)}</h2>`}
        ${item.thesis ? `<p><em>${esc(item.thesis)}</em></p>` : ''}
        <p class="lead">${esc(item.summary)}</p>
        ${preview ? '<a href="/research/tractography/">Read my tractography thesis overview →</a>' : details}
        ${!preview && item.url ? `<a href="${esc(item.url)}">${esc(item.linkLabel)} ↗</a>` : ''}
      </div>
    </article>`;
  }).join('\n');
  mkdirSync(path,{recursive:true});
  writeFileSync(path+'/index.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${root}assets/choices.webp">
  <link rel="icon" href="/assets/mark.svg">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/topics.css">
</head>
<body class="wrap">
  <header class="nav">
    <a class="brand" href="/"><img src="/assets/mark.svg" alt="">Om Mahajan</a>
    <nav aria-label="Topics">${nav}</nav>
    <a class="small-btn" href="/#campus/${section}">Puzzle world</a>
  </header>
  <main>
    <div class="intro">
      <p><a href="/#portfolio">${esc(profile.name)}</a>${thesis ? ' / <a href="/research/">Research</a>' : ''}</p>
      <h1>${esc(heading)}</h1>
    </div>
    ${articles}
  </main>
  <footer><a href="/#portfolio">Classic portfolio</a><a href="/${profile.cv}">Download CV</a><a href="/#contact">Contact</a></footer>
</body>
</html>
`.replace(/^[ \t]+$/gm,''));
}
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['',...pages.map(([path])=>path+'/')].map(path=>`  <url><loc>${root+path}</loc></url>`).join('\n')}
</urlset>
`);
