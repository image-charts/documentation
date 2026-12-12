/**
 * Docusaurus plugin: writes build/llms.txt (https://llmstxt.org) after the build.
 *
 * The list comes from the built pages themselves (title and meta description of
 * each route), so it never drifts from the documentation. Pages left out: the
 * 404 page, the search page, the GENERATED-* partials and any page marked noindex.
 */
const fs = require('fs');
const path = require('path');

const SECTIONS = [
  { title: 'Reference', test: (p) => p.startsWith('/reference/') },
  { title: 'Guides', test: (p) => p.startsWith('/guides/') },
  { title: 'Documentation', test: () => true },
];

function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/** Reads the title, description and robots directive of one built page. */
function readPage(html, siteTitle) {
  const title = /<title[^>]*>([^<]*)<\/title>/i.exec(html);
  const desc = /<meta[^>]*name="description"[^>]*content="([^"]*)"/i.exec(html);
  const robots = /<meta[^>]*name="robots"[^>]*content="([^"]*)"/i.exec(html);
  let t = title ? decodeEntities(title[1]).trim() : '';
  const suffix = ` | ${siteTitle}`;
  if (t.endsWith(suffix)) t = t.slice(0, -suffix.length);
  return {
    title: t,
    description: desc ? decodeEntities(desc[1]).trim() : '',
    noindex: robots ? /noindex/i.test(robots[1]) : false,
  };
}

function isListed(route) {
  return route !== '/404.html' && !/^\/search\/?$/.test(route) && !/\/GENERATED-/i.test(route);
}

/** Builds the llms.txt text from [{url, path, title, description}]. */
function buildLlmsTxt({ name, summary, intro, pages }) {
  const sorted = [...pages].sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : a.path.localeCompare(b.path)));
  const groups = SECTIONS.map((s) => ({ title: s.title, items: [] }));
  for (const page of sorted) {
    const i = SECTIONS.findIndex((s) => s.test(page.path));
    groups[i].items.push(page);
  }
  const order = ['Documentation', 'Reference', 'Guides'];
  let out = `# ${name}\n\n> ${summary}\n\n${intro}\n`;
  for (const title of order) {
    const group = groups.find((g) => g.title === title);
    if (!group.items.length) continue;
    out += `\n## ${title}\n\n`;
    for (const p of group.items) {
      out += `- [${p.title}](${p.url})${p.description ? `: ${p.description}` : ''}\n`;
    }
  }
  return out;
}

module.exports = function llmsTxtPlugin(context) {
  return {
    name: 'llms-txt',
    async postBuild({ routesPaths, outDir }) {
      const { siteConfig } = context;
      const pages = [];
      for (const route of new Set(routesPaths)) {
        if (!isListed(route)) continue;
        const file = path.join(outDir, route, 'index.html');
        if (!fs.existsSync(file)) continue;
        const page = readPage(fs.readFileSync(file, 'utf8'), siteConfig.title);
        if (page.noindex || !page.title) continue;
        pages.push({ ...page, path: route, url: new URL(route, siteConfig.url).href });
      }
      const text = buildLlmsTxt({
        name: siteConfig.title,
        summary:
          'Reference documentation of the Image-Charts API: a chart is a URL (https://image-charts.com/chart?...) that returns a PNG, GIF or SVG image, with Google Image Charts parameters, Chart.js configurations, GraphViz graphs and QR codes.',
        intro:
          'Each page below documents one chart type, one URL parameter or one integration, with working chart URLs. Main site, pricing and comparisons: https://www.image-charts.com/llms.txt',
        pages,
      });
      fs.writeFileSync(path.join(outDir, 'llms.txt'), text);
    },
  };
};

module.exports.buildLlmsTxt = buildLlmsTxt;
module.exports.readPage = readPage;
module.exports.isListed = isListed;
