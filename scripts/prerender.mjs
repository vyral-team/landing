// Build-time prerender: writes static HTML for every route so search engines
// and AI crawlers see real content, plus sitemap.xml, robots.txt and a
// 404.html SPA fallback for GitHub Pages.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverEntry = path.join(root, "dist-server", "entry-server.js");

const { render, allRoutes, canonicalUrl, SITE_URL } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Replace the value of `attr` on the first <tag key="keyVal" ...> element.
function setAttr(html, tag, key, keyVal, attr, value) {
  const re = new RegExp(`(<${tag}\\b[^>]*\\b${key}="${keyVal}"[^>]*\\b${attr}=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: <${tag} ${key}="${keyVal}"> not found in index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function applyHead(html, meta) {
  const url = canonicalUrl(meta.path);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = setAttr(html, "meta", "name", "description", "content", meta.description);
  html = setAttr(html, "meta", "property", "og:title", "content", meta.title);
  html = setAttr(html, "meta", "property", "og:description", "content", meta.description);
  html = setAttr(html, "meta", "property", "og:url", "content", url);
  html = setAttr(html, "meta", "name", "twitter:title", "content", meta.title);
  html = setAttr(html, "meta", "name", "twitter:description", "content", meta.description);
  html = setAttr(html, "link", "rel", "canonical", "href", url);
  return html;
}

// React outlines large completed Suspense boundaries (content in a hidden div,
// swapped in by an inline script). Fold them back in place so the page reads
// top-to-bottom without JS — that's what crawlers and AI bots index.
function inlineBoundaries(html) {
  let out = html;
  for (const m of [...html.matchAll(/<div hidden id="(S:\d+)">/g)]) {
    const segId = m[1];
    const start = out.indexOf(m[0]);
    const scriptAt = out.indexOf("<script", start);
    const closeAt = out.lastIndexOf("</div>", scriptAt);
    if (start < 0 || scriptAt < 0 || closeAt < start) throw new Error(`prerender: can't inline ${segId}`);
    const content = out.slice(start + m[0].length, closeAt);
    const bId = segId.replace("S:", "B:");
    const fallbackRe = new RegExp(`<!--\\$\\?--><template id="${bId}"></template>[\\s\\S]*?<!--/\\$-->`);
    if (!fallbackRe.test(out)) throw new Error(`prerender: fallback for ${bId} not found`);
    out = out.slice(0, start) + out.slice(closeAt + "</div>".length);
    out = out.replace(fallbackRe, () => `<!--$-->${content}<!--/$-->`);
  }
  // Drop React's streaming runtime scripts; nothing is left for them to do.
  return out.replace(/<script>[^<]*(\$RC|\$RT|\$RB|\$RV)[^<]*<\/script>/g, "");
}

for (const meta of allRoutes) {
  const appHtml = inlineBoundaries(await render(meta.path));
  if (/<template id="B:|hidden id="S:|Loading…/.test(appHtml)) throw new Error(`prerender: ${meta.path} still has a suspended boundary`);
  if (!appHtml || appHtml.length < 500) throw new Error(`prerender: ${meta.path} rendered almost nothing`);
  const html = applyHead(template, meta).replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered-path="${meta.path}">${appHtml}</div>`
  );
  const outDir = meta.path === "/" ? dist : path.join(dist, meta.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  console.log(`prerendered ${meta.path} (${Math.round(appHtml.length / 1024)} KB)`);
}

// Unknown URLs: GitHub Pages serves 404.html; the app client-renders and it isn't indexed.
const notFound = template.replace(
  '<meta name="viewport"',
  '<meta name="robots" content="noindex" />\n    <meta name="viewport"'
);
fs.writeFileSync(path.join(dist, "404.html"), notFound);

const today = new Date().toISOString().slice(0, 10);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  allRoutes.map((r) => `  <url><loc>${canonicalUrl(r.path)}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`wrote sitemap.xml (${allRoutes.length} urls), robots.txt, 404.html`);
