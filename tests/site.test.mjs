import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { parseHTML } from 'linkedom';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const base = `/${(process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');
const origin = 'https://site.example';

async function loadPage(locale) {
  const route = locale === 'en' ? '' : 'ru/';
  const html = await readFile(path.join(root, route, 'index.html'), 'utf8');
  const window = parseHTML(html);
  return { window, document: window.document, html, url: new URL(`${base}${route}`, origin) };
}

function outputFile(url) {
  assert.ok(url.pathname.startsWith(base), `Path is outside the configured base: ${url.pathname}`);
  const relative = decodeURIComponent(url.pathname.slice(base.length));
  return path.join(root, relative, url.pathname.endsWith('/') ? 'index.html' : '');
}

for (const locale of ['en', 'ru']) {
  test(`${locale}: localized page structure and metadata`, async () => {
    const { document } = await loadPage(locale);
    assert.equal(document.documentElement.lang, locale);
    assert.equal(document.querySelectorAll('h1').length, 1);
    assert.equal(document.querySelectorAll('main').length, 1);
    assert.match(document.title, /ScreenCompanion/);
    assert.ok(document.querySelector('meta[name="description"]').content.length > 60);
    assert.equal(document.querySelector('meta[property="og:title"]').content, document.title);
    const title = document.querySelector('h1').textContent;
    assert.match(title, locale === 'ru' ? /Вопрос.*Ответ/s : /Answers.*screen/s);
    assert.match(document.querySelector('.hero-note').textContent, /Windows and Fedora 44|Windows и Fedora 44/);
    assert.match(document.querySelector('.hero-note').textContent, locale === 'ru' ? /API-ключ/ : /API key/);
    assert.equal(document.querySelectorAll('.feature-item').length, 3);
    assert.equal(document.querySelectorAll('.steps > li').length, 3);
    assert.equal(document.querySelectorAll('.faq-item').length, 10);
  });

  test(`${locale}: language links work independently of JavaScript`, async () => {
    const { document } = await loadPage(locale);
    const links = document.querySelectorAll('.language-switch a');
    assert.equal(links.length, 2);
    for (const link of links) {
      const target = link.getAttribute('hreflang');
      assert.equal(link.getAttribute('href'), `${base}${target === 'ru' ? 'ru/' : ''}`);
      const destination = await loadPage(target);
      assert.equal(destination.document.documentElement.lang, target);
      assert.equal(link.getAttribute('aria-current'), target === locale ? 'page' : null);
    }
  });

  test(`${locale}: internal links, fragment targets, and page assets exist`, async () => {
    const { document, url } = await loadPage(locale);
    const ids = [...document.querySelectorAll('[id]')].map(element => element.id);
    assert.equal(ids.length, new Set(ids).size, 'Page IDs must be unique');
    for (const element of document.querySelectorAll('a[href], link[href], script[src], img[src]')) {
      const href = element.getAttribute('href') || element.getAttribute('src');
      assert.ok(href && href !== '#', 'Links must have real destinations');
      const destination = new URL(href, url);
      if (destination.origin !== origin) {
        assert.equal(destination.protocol, 'https:');
        continue;
      }
      const file = outputFile(destination);
      assert.ok((await stat(file)).isFile(), `Missing local file for ${href}`);
      if (destination.hash) {
        const target = parseHTML(await readFile(file, 'utf8')).document;
        assert.ok(target.getElementById(decodeURIComponent(destination.hash.slice(1))), `Missing fragment target ${href}`);
      }
    }
  });

  test(`${locale}: approved branding assets and sharing metadata resolve below the base path`, async () => {
    const { document, url } = await loadPage(locale);
    for (const selector of ['.brand img', '.footer-wordmark img']) {
      const image = document.querySelector(selector);
      assert.equal(image.getAttribute('alt'), '');
      assert.equal(image.getAttribute('src'), `${base}sc-icon-180.png`);
      assert.ok((await stat(outputFile(new URL(image.getAttribute('src'), url)))).isFile());
    }
    assert.equal(document.querySelector('link[rel="apple-touch-icon"]').getAttribute('href'), `${base}sc-icon-180.png`);
    assert.ok(document.querySelector(`link[rel="icon"][href="${base}sc-icon-32.png"]`));
    assert.ok(document.querySelector(`link[rel="icon"][href="${base}sc-icon.ico"]`));
    const sharing = document.querySelector('meta[property="og:image"]').content;
    assert.equal(new URL(sharing, url).pathname, `${base}social-${locale}.png`);
    assert.equal(document.querySelector('meta[name="twitter:card"]').content, 'summary_large_image');
    assert.equal(document.querySelector('meta[name="twitter:image"]').content, sharing);
    // PNG stores its width and height as big-endian integers at bytes 16 and 20.
    const png = await readFile(outputFile(new URL(sharing, url)));
    assert.equal(png.readUInt32BE(16), Number(document.querySelector('meta[property="og:image:width"]').content));
    assert.equal(png.readUInt32BE(20), Number(document.querySelector('meta[property="og:image:height"]').content));

    const app = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
    assert.equal(app['@type'], 'SoftwareApplication');
    assert.ok((await stat(outputFile(new URL(app.image, url)))).isFile());
  });

  test(`${locale}: app screens are described and every size they offer exists`, async () => {
    const { document, url } = await loadPage(locale);
    const screens = [...document.querySelectorAll('.app-screen')];
    assert.equal(screens.length, 4);
    for (const screen of screens) {
      const image = screen.querySelector('img');
      assert.ok(image.getAttribute('alt').length > 30);
      assert.ok(image.getAttribute('width') && image.getAttribute('height'), 'Reserve space before the image loads');
      for (const source of screen.querySelectorAll('source, img')) {
        for (const candidate of source.getAttribute('srcset').split(',')) {
          const file = outputFile(new URL(candidate.trim().split(' ')[0], url));
          assert.ok((await stat(file)).isFile(), `Missing screen ${candidate}`);
        }
      }
    }
  });

  test(`${locale}: example text in another language is marked`, async () => {
    const { document } = await loadPage(locale);
    const examples = JSON.parse(document.querySelector('[data-demo]').dataset.examples);
    const cyrillic = /[а-яё]/i;
    for (const { content, contentLang = locale, answer, answerLang = locale } of examples) {
      for (const [text, lang] of [[content, contentLang], [answer, answerLang]]) {
        if (cyrillic.test(text)) assert.equal(lang, 'ru');
        else if (/[a-z]{3}/i.test(text) && !/[=(]/.test(text)) assert.equal(lang, 'en');
      }
    }
  });

  test(`${locale}: shared download navigation leads to the published assets for each edition`, async () => {
    const { document } = await loadPage(locale);
    for (const selector of ['.hero-actions .button', '.header-download', '.mobile-nav-download']) {
      assert.equal(document.querySelector(selector).getAttribute('href'), '#download');
    }

    const repository = 'https://github.com/Ziyadin23/ScreenCompanion';
    const editions = [...document.querySelectorAll('#download .download-release')];
    const published = [
      {
        version: 'v0.4.14',
        tag: 'v0.4.14',
        assets: ['SC-v0.4.14.exe', 'SC-v0.4.14.zip'],
        guide: 'v0.4.14/docs/USER_GUIDE.md',
      },
      {
        version: 'v0.5.0-beta.16',
        tag: 'v0.5.0-beta.16',
        assets: ['SC-Setup-v0.5.0-beta.16.exe', 'SC-v0.5.0-beta.16.zip', 'SC-v0.5.0-beta.16.exe', 'SHA256SUMS.txt'],
        guide: 'v0.5.0-beta.16/docs/USER_GUIDE.md#setup-and-migration',
      },
      {
        version: 'v0.5.0-beta.23',
        tag: 'fedora-v0.5.0-beta.23',
        assets: ['SC-v0.5.0-beta.23-x86_64.rpm', 'SHA256SUMS.txt'],
        guide: 'e2f72a8595dca132e6d1de73ee1fc6660017e108/docs/USER_GUIDE.md#linux-setup-and-controls',
      },
    ];
    assert.equal(editions.length, published.length);
    for (const [index, { version, tag, assets, guide }] of published.entries()) {
      const edition = editions[index];
      const assetUrls = assets.map(asset => `${repository}/releases/download/${tag}/${asset}`);
      assert.equal(edition.querySelector('.release-version').textContent, version);
      assert.equal(edition.querySelector('.button').getAttribute('href'), assetUrls[0]);
      assert.deepEqual([...edition.querySelectorAll('a')].map(link => link.getAttribute('href')), [
        ...assetUrls,
        `${repository}/releases/tag/${tag}`,
        `${repository}/blob/${guide}`,
      ]);
    }
    assert.deepEqual(editions.map(edition => edition.querySelector('time').getAttribute('datetime')), ['2026-10-23', '2026-11-22', '2026-11-29']);
    for (const edition of editions) assert.match(edition.querySelector('.button-size').textContent, /^\d+\s(MB|МБ)$/);
    const install = editions[2].querySelector('[data-copy-text]').textContent;
    for (const asset of published[2].assets) assert.ok(install.includes(asset), `Install commands should use ${asset}`);
    assert.match(editions[1].querySelector('.release-description').textContent, /Windows 11 x64/);
    assert.match(editions[2].querySelector('.release-description').textContent, /Fedora 44 x86-64.*KDE Plasma.*Hyprland.*Wayland/);
  });

  test(`${locale}: accessible controls, illustrations, and section names`, async () => {
    const { document } = await loadPage(locale);
    for (const element of document.querySelectorAll('a, button, summary')) {
      assert.ok((element.getAttribute('aria-label') || element.textContent).trim(), 'Every control needs an accessible name');
    }
    for (const section of document.querySelectorAll('section')) {
      const label = section.getAttribute('aria-labelledby');
      assert.ok(label && document.getElementById(label), 'Every section must reference its heading');
    }
    for (const image of document.querySelectorAll('svg[role="img"]')) assert.ok(image.getAttribute('aria-label').length > 30);
    for (const icon of document.querySelectorAll('svg:not([role="img"])')) assert.equal(icon.getAttribute('aria-hidden'), 'true');
    assert.equal(document.querySelector('.skip-link').getAttribute('href'), '#main');
    assert.equal(document.querySelector('.mobile-menu > summary').tagName, 'SUMMARY');
    for (const item of document.querySelectorAll('.faq-item')) {
      assert.equal(item.tagName, 'DETAILS');
      assert.ok(item.querySelector('summary') && item.querySelector('.faq-answer p'));
    }
  });

  test(`${locale}: all typefaces and styles load from the site itself`, async () => {
    const { document, url } = await loadPage(locale);
    for (const stylesheet of document.querySelectorAll('link[rel="stylesheet"]')) {
      const stylesheetURL = new URL(stylesheet.getAttribute('href'), url);
      assert.equal(stylesheetURL.origin, origin);
      const css = await readFile(outputFile(stylesheetURL), 'utf8');
      assert.ok(css.includes('prefers-reduced-motion'));
      assert.ok(css.includes('focus-visible'));
      for (const match of css.matchAll(/url\(([^)]+)\)/g)) {
        const href = match[1].replace(/^["']|["']$/g, '');
        if (href.startsWith('data:')) continue;
        const assetURL = new URL(href, stylesheetURL);
        assert.equal(assetURL.origin, origin);
        assert.ok((await stat(outputFile(assetURL))).isFile(), `Missing stylesheet asset ${href}`);
      }
    }
    assert.equal(document.querySelectorAll('form, input, iframe').length, 0);
  });
}

test('the 404 page leads back to both languages and stays out of search', async () => {
  const { document } = parseHTML(await readFile(path.join(root, '404.html'), 'utf8'));
  assert.equal(document.querySelector('meta[name="robots"]').content, 'noindex');
  assert.equal(document.querySelector('link[rel="canonical"]'), null);
  assert.deepEqual([...document.querySelectorAll('main a')].map(link => link.getAttribute('href')), [base, `${base}ru/`]);
  // Unknown addresses can be at any depth, so every link has to start at the site root.
  for (const link of document.querySelectorAll('header a')) assert.match(link.getAttribute('href'), /^(\/|https:)/);
  const home = (await loadPage('en')).document;
  for (const link of document.querySelectorAll('header a[href*="#"]')) {
    assert.ok(home.getElementById(link.getAttribute('href').split('#')[1]), `Missing home section ${link.getAttribute('href')}`);
  }
});

test('the mobile menu closes on navigation, Escape, outside click, and desktop resize', async () => {
  const { document, window, url } = await loadPage('en');
  const menu = document.querySelector('.mobile-menu');
  const summary = menu.querySelector('summary');
  let focused = false;
  summary.focus = () => { focused = true; };
  let onDesktopResize;
  const matchMedia = () => ({ addEventListener: (_, listener) => { onDesktopResize = listener; } });
  const context = vm.createContext({ document, Node: window.Node, window: { matchMedia } });

  for (const script of document.querySelectorAll('script[type="module"]')) {
    const source = script.getAttribute('src');
    const code = source ? await readFile(outputFile(new URL(source, url)), 'utf8') : script.textContent;
    vm.runInContext(code, context);
  }

  menu.open = true;
  menu.querySelector('a').dispatchEvent(new window.Event('click', { bubbles: true }));
  assert.equal(menu.open, false, 'Navigation should close the menu');

  menu.open = true;
  const escape = new window.Event('keydown', { bubbles: true });
  Object.defineProperty(escape, 'key', { value: 'Escape' });
  menu.dispatchEvent(escape);
  assert.equal(menu.open, false, 'Escape should close the menu');
  assert.equal(focused, true, 'Escape should restore focus to the menu summary');

  menu.open = true;
  document.querySelector('h1').dispatchEvent(new window.Event('click', { bubbles: true }));
  assert.equal(menu.open, false, 'Clicking outside should close the menu');

  menu.open = true;
  assert.ok(onDesktopResize, 'The menu should observe the desktop breakpoint');
  onDesktopResize({ matches: true });
  assert.equal(menu.open, false, 'Desktop resize should close the menu');
});
