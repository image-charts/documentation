const test = require('node:test');
const assert = require('node:assert');
const { buildLlmsTxt, readPage, isListed } = require('./llms-txt');

test('readPage strips the site title suffix and decodes entities', () => {
  const html =
    '<title data-rh="true">Bars &amp; Lines | Image-Charts Documentation</title>' +
    '<meta data-rh="true" name="description" content="Draw &quot;bars&quot; &#x27;now&#x27;">';
  assert.deepStrictEqual(readPage(html, 'Image-Charts Documentation'), {
    title: 'Bars & Lines',
    description: 'Draw "bars" \'now\'',
    noindex: false,
  });
});

test('readPage flags noindex pages', () => {
  const html = '<title>X</title><meta name="robots" content="noindex, nofollow">';
  assert.strictEqual(readPage(html, 'S').noindex, true);
});

test('isListed leaves out 404, search and GENERATED partials', () => {
  assert.strictEqual(isListed('/404.html'), false);
  assert.strictEqual(isListed('/search/'), false);
  assert.strictEqual(isListed('/GENERATED-google-fonts/'), false);
  assert.strictEqual(isListed('/chart-js/'), true);
});

test('buildLlmsTxt puts the root first and groups reference and guides', () => {
  const pages = [
    { path: '/reference/zoom/', url: 'https://d/reference/zoom/', title: 'Zoom', description: 'z' },
    { path: '/guides/a/', url: 'https://d/guides/a/', title: 'Guide A', description: '' },
    { path: '/bar-charts/', url: 'https://d/bar-charts/', title: 'Bar', description: 'b' },
    { path: '/', url: 'https://d/', title: 'Home', description: 'h' },
  ];
  const text = buildLlmsTxt({ name: 'Docs', summary: 'S', intro: 'I', pages });
  assert.strictEqual(
    text,
    '# Docs\n\n> S\n\nI\n' +
      '\n## Documentation\n\n- [Home](https://d/): h\n- [Bar](https://d/bar-charts/): b\n' +
      '\n## Reference\n\n- [Zoom](https://d/reference/zoom/): z\n' +
      '\n## Guides\n\n- [Guide A](https://d/guides/a/)\n',
  );
});
