// Rebuild the earlier image edition from profile.html with Node.js and Playwright.
const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const assetDir = path.join(root, 'assets', 'folio');
const layouts = { wide: 846, medium: 540, compact: 320 };
const compactMedia = '(max-width: 510px), (min-width: 768px) and (max-width: 810px)';
const mediumMedia = '(max-width: 1140px)';

const descriptions = {
  introduction: 'Jiehao Li, Macau University of Science and Technology. Undergraduate researcher in statistical learning theory and probabilistic forecasting. Read the full profile as text.',
  theory: 'Current research in statistical learning theory. Three illustrated questions concern shared betting directions, the means reachable under a weight cap, and dependence across forecast time steps.',
  'detail-drift': 'Detail Drift studies product fidelity in generated video. In an observed case, a repair changed CAR CUP to CARI CUP. Two controlled studies examine returning package print and which object receives a local edit.',
  'embedding-microscope': 'Embedding Microscope. In a three-passage Chinese retrieval experiment, E5 kept the relevant passage first after a paraphrase. For MiniLM it moved from first to second.',
  'beyond-the-timetable': 'Beyond the Timetable, a faculty onboarding simulation by HRM D1 Group 12. Maya has a teaching clinic at 14:00 and lesson preparation until 17:00. Try rescheduling the chair’s meeting.'
};

function escapeAttribute(s) {
  return s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function picture(band, halfWidth) {
  const file = './assets/folio/' + band.name + '-';
  const alt = escapeAttribute(descriptions[band.name] || band.text);
  const image = '<picture><source media="' + compactMedia + '" srcset="' + file + 'compact.png" />' +
    '<source media="' + mediumMedia + '" srcset="' + file + 'medium.png" />' +
    '<img align="top" width="' + (halfWidth ? 50 : 100) + '%" src="' + file + 'wide.png" alt="' + alt + '" /></picture>';
  return band.href ? '<a href="' + escapeAttribute(band.href) + '">' + image + '</a>' : image;
}

async function render() {
  await fs.mkdir(assetDir, { recursive: true });
  const executablePath = process.env.PROFILE_BROWSER_PATH;
  const browser = await chromium.launch(executablePath ? { executablePath } : {});
  try {
    const page = await browser.newPage({ deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await page.goto(pathToFileURL(path.join(__dirname, 'profile.html')).href);
    const bands = page.locator('[data-band]');
    for (const [layout, width] of Object.entries(layouts)) {
      await page.setViewportSize({ width, height: 1100 });
      await page.evaluate(() => document.fonts.ready);
      for (const el of await bands.all()) {
        const name = await el.getAttribute('data-band');
        const fits = await el.evaluate(node => node.scrollWidth <= node.clientWidth + 1);
        if (!fits) throw new Error(name + ' overflows the ' + layout + ' layout');
        await el.screenshot({ path: path.join(assetDir, name + '-' + layout + '.png'), animations: 'disabled' });
      }
    }
    const groups = await page.locator('main > *').evaluateAll(nodes => nodes.map(node => {
      const actions = node.classList.contains('actions');
      const children = actions ? [...node.children] : [node];
      return { actions, id: node.id, bands: children.map(el => ({
        name: el.dataset.band,
        href: (el.getAttribute('href') || el.dataset.link || '').replace('../PROFILE.md','./PROFILE.md'),
        text: el.textContent.replace('↗','').trim()
      })) };
    }));
    const rows = ['<div><img align="top" width="100%" src="./assets/ink-tech-ai-header-final-1200.png" alt="Kitho Lee. An ink-wash mountain landscape." /></div>'];
    for (const group of groups) {
      const anchor = group.id ? '<a name="' + group.id + '"></a>' : '';
      // Keep adjoining image links on the same line. A whitespace node would wrap a half-width link.
      rows.push('<div>' + anchor + group.bands.map(b => picture(b, group.actions)).join('') + '</div>');
    }
    await fs.writeFile(path.join(root, 'PROFILE-IMAGE.md'), rows.join('\n') + '\n');

    const transcript = await page.locator('main').evaluate(main => {
      const parts = [];
      const plain = el => el.textContent.trim();
      function walk(el) {
        const tag = el.tagName.toLowerCase();
        if (el.classList.contains('small-link')) return;
        if (el.classList.contains('category')) { parts.push('## ' + plain(el)); return; }
        if (el.classList.contains('actions')) {
          parts.push([...el.children].map(a=>'['+plain(a).replace('↗','').trim()+']('+a.getAttribute('href')+')').join(' · '));
          return;
        }
        if (el.classList.contains('theory')) {
          walk(el.querySelector('h3'));
          walk(el.querySelector('svg'));
          walk(el.querySelector('p'));
          return;
        }
        if (el.children.length) {
          if (tag === 'svg') { parts.push('*'+el.getAttribute('aria-label')+'.*'); return; }
          if (el.classList.contains('print-pair') || el.classList.contains('agenda')) {
            parts.push([...el.children].map(d=>'- '+plain(d.children[0])+' — '+plain(d.children[1])).join('\n')); return;
          }
          if (tag === 'table') {
            const rows = [...el.rows].map(row=>'| '+[...row.cells].map(plain).join(' | ')+' |');
            rows.splice(1,0,'| --- | --- | --- |');
            parts.push(plain(el.caption),rows.join('\n')); return;
          }
          for (const child of el.children) walk(child);
          return;
        }
        let text = plain(el);
        if (!text) return;
        if (tag==='h1') text='# '+text;
        if (tag==='h2') text='### '+text;
        if (tag==='h3') text='#### '+text;
        parts.push(text);
      }
      walk(main);
      return parts.join('\n\n')+'\n';
    });
    await fs.writeFile(path.join(root, 'PROFILE.md'),transcript);
  } finally { await browser.close(); }
}
render().catch(err=>{ console.error(err); process.exitCode=1; });
