// Ports the archived DDON Shop & Goods pages (archive/shop/**) to:
//   1. Docusaurus MDX docs (docs/**, sidebars.generated.json, src/data/*.generated.json, static/img/**)
//   2. Self-contained NetFront 3.5 HTML 4.01 in-game site (static/ingame/** -> build-server/ingame/**)
// Run: node tools/port.mjs (or via npm run port / build:server).
import fs from 'node:fs';
import path from 'node:path';
import posixpath from 'node:path/posix';
import { parse, parseFragment } from 'parse5';
import { expandLotScript } from './lot-script.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const archRoot = path.join(root, 'archive');
const recoveredRoot = path.join(root, 'recovered');
const shopRoot = path.join(archRoot, 'shop');
const docsDir = path.join(root, 'docs');
const staticImg = path.join(root, 'static', 'img');
const ingameDir = path.join(root, 'static', 'ingame');
const ingameImg = path.join(ingameDir, 'img');
const ingameAssetBase = (process.env.DDON_SHOP_INGAME_BASE || '/ddon-shop/ingame/').replace(/\/?$/, '/');
const isServerBuild = process.env.DDON_SHOP_BASE_URL === '/web/shop/' || ingameAssetBase === '/web/shop/';
const manualWebBase = (process.env.DDON_MANUAL_WEB_BASE || (isServerBuild ? '/web/manual/' : 'https://ddon-research.github.io/ddon-manual/')).replace(/\/?$/, '/');
const manualIngameBase = (process.env.DDON_MANUAL_INGAME_BASE || (ingameAssetBase === '/web/shop/' ? '/web/manual/nojs/' : '/ddon-manual/')).replace(/\/?$/, '/');

const report = { pages: [], missingImages: new Map(), missingPages: new Map(), external: new Map() };
const note = (map, key, page) => {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(page);
};

// ---- tree helpers -------------------------------------------------------------------------
const attr = (n, name) => n?.attrs?.find((a) => a.name === name)?.value;
const hasClass = (n, c) => (attr(n, 'class') || '').split(/\s+/).includes(c);
function* walk(n) {
  yield n;
  for (const c of n.childNodes || []) yield* walk(c);
  if (n.content) yield* walk(n.content);
}
const find = (n, pred) => {
  for (const x of walk(n)) if (pred(x)) return x;
  return null;
};
const textOf = (n) => [...walk(n)].filter((x) => x.nodeName === '#text').map((x) => x.value).join('');

// ---- discover all archived shop HTML pages ------------------------------------------------
function walkFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkFiles(p));
    else if (e.isFile()) out.push(p);
  }
  return out;
}

const archivedHtmlFiles = walkFiles(shopRoot)
  .filter((p) => p.endsWith('.html'))
  .map((p) => path.relative(shopRoot, p).replace(/\\/g, '/'))
  .sort();

const docIdOf = (rel) => rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
const allDocIds = new Set(archivedHtmlFiles.map(docIdOf));
const urlDirOf = (rel) => {
  const noIdx = rel.endsWith('/index.html') ? rel.slice(0, -'/index.html'.length) : rel;
  return posixpath.dirname('/shop/' + noIdx) + '/';
};

// ---- inline content fragments injected via document.write (common/js/notes.js) -------------
const notesJsPath = path.join(archRoot, 'common', 'js', 'notes.js');
const notesHtml = fs.existsSync(notesJsPath)
  ? [...fs.readFileSync(notesJsPath, 'utf8').matchAll(/elm\s*\+=\s*'([^']*)'/g)].map((m) => m[1]).join('\n')
  : '';
const notesFragment = notesHtml ? parseFragment(notesHtml) : null;

// ---- resolve links & images ---------------------------------------------------------------
function resolveLink(href, fromRel) {
  if (!href) return { kind: 'none' };
  const trimmed = href.trim();
  if (trimmed.startsWith('#')) return { kind: 'anchor', to: trimmed };
  if (trimmed.startsWith('javascript:')) return { kind: 'none' };
  if (/^(https?:)?\/\//.test(trimmed) || trimmed.startsWith('mailto:')) {
    const m = /^https?:\/\/members\.dd-on\.jp(?::80)?(\/(?:shop|manual)(?:\/[^?#]*)?)(?:[?#](.*))?$/i.exec(trimmed);
    if (!m) return { kind: 'external', to: trimmed };
    // Rewrite members.dd-on.jp/shop/... or /manual/... links as local/manual targets
    return resolveLink(m[1] + (trimmed.includes('#') ? '#' + trimmed.split('#')[1] : ''), fromRel);
  }
  const [rawPath, frag] = trimmed.split('#');
  const cleanPath = rawPath.split('?')[0];
  const resolved = cleanPath.startsWith('/') ? posixpath.normalize(cleanPath) : posixpath.resolve(urlDirOf(fromRel), cleanPath);
  if (resolved === '/shop' || resolved === '/shop/' || resolved === '/') {
    return { kind: 'page', to: '/', docId: 'index' };
  }
  if (resolved === '/manual' || resolved === '/manual/' || resolved.startsWith('/manual/')) {
    const slug = resolved.replace(/^\/manual\/?/, '').replace(/\/?index\.html$/i, '').replace(/\.html$/i, '').replace(/\/$/, '');
    return { kind: 'manual', slug, frag: frag ? '#' + frag : '' };
  }
  if (resolved.startsWith('/shop/')) {
    const id = resolved.slice('/shop/'.length).replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
    if (allDocIds.has(id)) return { kind: 'page', to: '/' + id + (frag ? '#' + frag : ''), docId: id };
    return { kind: 'missing', to: resolved };
  }
  return { kind: 'missing', to: resolved };
}

function resolveArchiveAsset(ref, fromRel) {
  if (!ref) return null;
  const clean = ref.trim().split('#')[0].split('?')[0];
  if (!clean || clean.startsWith('data:') || /^(https?:)?\/\//.test(clean)) return { missing: clean };
  const resolved = clean.startsWith('/')
    ? posixpath.normalize(clean)
    : posixpath.resolve(fromRel.startsWith('/') ? posixpath.dirname(fromRel) + '/' : urlDirOf(fromRel), clean);
  if (!resolved.startsWith('/')) return { missing: clean };
  const diskRel = resolved.slice(1);
  const fromArch = path.join(archRoot, diskRel);
  const fromRec = path.join(recoveredRoot, diskRel);
  const from =
    fs.existsSync(fromArch) && fs.statSync(fromArch).isFile()
      ? fromArch
      : fs.existsSync(fromRec) && fs.statSync(fromRec).isFile()
        ? fromRec
        : null;
  if (from) {
    // static/img/<rel>: keep common/..., search/..., sp_ingame/..., and strip leading shop/img/ -> shop/...
    const outRel = diskRel.startsWith('shop/img/') ? 'shop/' + diskRel.slice('shop/img/'.length) : diskRel;
    return { rel: outRel, from, diskRel, recovered: from === fromRec };
  }
  return { missing: resolved };
}

const copiedWeb = new Set();
function copyWebImage(r) {
  if (copiedWeb.has(r.rel)) return;
  copiedWeb.add(r.rel);
  const dst = path.join(staticImg, r.rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(r.from, dst);
}

const copiedIngame = new Set();
function copyIngameImage(r) {
  if (copiedIngame.has(r.rel)) return;
  copiedIngame.add(r.rel);
  const dst = path.join(ingameImg, r.rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(r.from, dst);
}

// ---- JSX serialisation --------------------------------------------------------------------
const VOID = new Set(['br', 'img', 'hr', 'input', 'meta', 'link', 'col', 'area', 'source', 'wbr']);
const RENAME = {
  class: 'className', for: 'htmlFor', colspan: 'colSpan', rowspan: 'rowSpan', cellpadding: 'cellPadding',
  cellspacing: 'cellSpacing', valign: 'vAlign', bgcolor: 'bgColor', tabindex: 'tabIndex', maxlength: 'maxLength',
  readonly: 'readOnly', frameborder: 'frameBorder', usemap: 'useMap', nowrap: 'noWrap',
};
const SKIP_ATTR = new Set(['heigth', 'styel', 'list']);
const SAFE_TEXT = /^[^{}<>*_`[\]\\~#|!&$:]*$/;
const NO_TEXT = new Set(['table', 'tbody', 'thead', 'tfoot', 'tr', 'colgroup']);

const jsString = (s) => '{' + JSON.stringify(s) + '}';
function text(s) {
  const t = s.replace(/\s+/g, ' ');
  if (t === ' ' || t === '') return t;
  if (SAFE_TEXT.test(t) && !/^\s*([-+>]|\d+[.)])/.test(t)) return t;
  return jsString(t);
}
function styleObject(css) {
  const out = [];
  for (const decl of css.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const v = decl.slice(i + 1).trim();
    if (!k) continue;
    const key = k.startsWith('--') ? JSON.stringify(k) : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out.push(`${/^[A-Za-z]\w*$/.test(key) ? key : JSON.stringify(key)}: ${JSON.stringify(v)}`);
  }
  return `{{${out.join(', ')}}}`;
}
function attrs(n, skip = []) {
  const out = [];
  for (const a of n.attrs || []) {
    if (skip.includes(a.name) || SKIP_ATTR.has(a.name) || a.name.startsWith('on') || a.name.includes(':')) continue;
    const name = RENAME[a.name] || a.name;
    if (a.name === 'style') out.push(`style=${styleObject(a.value)}`);
    else if (/[\n\r\t"\\]/.test(a.value)) out.push(`${name}={${JSON.stringify(a.value)}}`);
    else out.push(`${name}=${JSON.stringify(a.value)}`);
  }
  return out.length ? ' ' + out.join(' ') : '';
}

function jsx(n, fromRel) {
  if (n.nodeName === '#text') return NO_TEXT.has(n.parentNode?.tagName) && !n.value.trim() ? '' : text(n.value);
  if (n.nodeName === '#comment') return '';
  const tag = n.tagName;
  if (!tag) return (n.childNodes || []).map((c) => jsx(c, fromRel)).join('');
  if (tag === 'script') {
    const s = (attr(n, 'src') || '').split('?')[0];
    if (s.endsWith('/notes.js') && notesFragment) {
      return (notesFragment.childNodes || []).map((c) => jsx(c, '/shop/')).join('');
    }
    if (!attr(n, 'src')) {
      const lotHtml = expandLotScript(textOf(n));
      if (lotHtml) {
        return (parseFragment(lotHtml).childNodes || []).map((c) => jsx(c, fromRel)).join('');
      }
    }
    return '';
  }
  if (tag === 'noscript' || tag === 'style' || tag.includes(':')) return '';
  const kids = () => (n.childNodes || []).map((c) => jsx(c, fromRel)).join('');
  if (tag === 'a') {
    const r = resolveLink(attr(n, 'href'), fromRel);
    const rest = attrs(n, ['href', 'target']);
    if (r.kind === 'page') return `<Link to=${JSON.stringify(r.to)}${rest}>${kids()}</Link>`;
    if (r.kind === 'manual') {
      const targetUrl = manualWebBase + r.slug + r.frag;
      return manualWebBase.startsWith('/')
        ? `<a href=${JSON.stringify(targetUrl)}${rest}>${kids()}</a>`
        : `<a href=${JSON.stringify(targetUrl)} target="_blank" rel="noopener noreferrer"${rest}>${kids()}</a>`;
    }
    if (r.kind === 'anchor') return `<a href=${JSON.stringify(r.to)}${rest}>${kids()}</a>`;
    if (r.kind === 'missing') {
      note(report.missingPages, r.to, fromRel);
      return `<MissingLink page=${JSON.stringify(r.to)}>${kids()}</MissingLink>`;
    }
    if (r.kind === 'external') {
      note(report.external, r.to, fromRel);
      return `<span className="external-link">${kids()}</span>`;
    }
    const parentId = n.parentNode?.tagName === 'li' ? attr(n.parentNode, 'id') || '' : '';
    if (r.kind === 'none' && /^tab\d/.test(parentId)) {
      const targetId = '#' + parentId.replace(/^tab/, 'lotList');
      return `<a href=${JSON.stringify(targetId)}${rest}>${kids()}</a>`;
    }
    return `<span${rest}>${kids()}</span>`;
  }
  if (tag === 'img') {
    const src = attr(n, 'src') || attr(n, 'data-src');
    const r = resolveArchiveAsset(src, fromRel);
    const rest = attrs(n, ['src', 'data-src', 'data-sp']);
    if (!r) return '';
    if (r.missing) {
      note(report.missingImages, r.missing, fromRel);
      return `<MissingImg src=${JSON.stringify(r.missing)}${rest} />`;
    }
    copyWebImage(r);
    return `<Img src=${JSON.stringify(r.rel)}${rest} />`;
  }
  if (VOID.has(tag)) return `<${tag}${attrs(n)} />`;
  if (tag === 'table' && !(n.childNodes || []).some((c) => c.tagName === 'tbody' || c.tagName === 'thead')) {
    return `<table${attrs(n)}><tbody>${kids()}</tbody></table>`;
  }
  return `<${tag}${attrs(n)}>${kids()}</${tag}>`;
}

// ---- NetFront 3.5 plain HTML serialiser (zero missing images, zero external links, zero scripts) ----
const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function htmlIngame(n, fromRel) {
  if (n.nodeName === '#text') return escHtml(n.value);
  if (n.nodeName === '#comment') return '';
  const tag = n.tagName;
  if (!tag) return (n.childNodes || []).map((c) => htmlIngame(c, fromRel)).join('');
  if (tag === 'script') {
    const s = (attr(n, 'src') || '').split('?')[0];
    if (s.endsWith('/notes.js') && notesFragment) {
      return (notesFragment.childNodes || []).map((c) => htmlIngame(c, '/shop/')).join('');
    }
    if (!attr(n, 'src')) {
      const lotHtml = expandLotScript(textOf(n));
      if (lotHtml) {
        return (parseFragment(lotHtml).childNodes || []).map((c) => htmlIngame(c, fromRel)).join('');
      }
    }
    return '';
  }
  if (tag === 'noscript' || tag === 'style' || tag.includes(':')) return '';
  const kids = () => (n.childNodes || []).map((c) => htmlIngame(c, fromRel)).join('');
  const at = (skip = []) => (n.attrs || [])
    .filter((a) => !skip.includes(a.name) && !SKIP_ATTR.has(a.name) && !a.name.startsWith('on') && !a.name.includes(':'))
    .map((a) => ` ${a.name}="${a.value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`)
    .join('');
  if (tag === 'a') {
    const r = resolveLink(attr(n, 'href'), fromRel);
    if (r.kind === 'anchor') return `<a href="${r.to}"${at(['href', 'target'])}>${kids()}</a>`;
    if (r.kind === 'manual') {
      const targetUrl = manualIngameBase.endsWith('/nojs/')
        ? manualIngameBase + (r.slug ? `${r.slug}/index.html` : 'index.html') + r.frag
        : manualIngameBase + r.slug + r.frag;
      return `<a href="${targetUrl}"${at(['href', 'target'])}>${kids()}</a>`;
    }
    if (r.kind === 'page' && r.docId.startsWith('ingame/')) {
      const target = r.docId.slice('ingame/'.length) + '/index.html';
      const frag = r.to.includes('#') ? '#' + r.to.split('#')[1] : '';
      return `<a href="${ingameAssetBase}${target}${frag}"${at(['href', 'target'])}>${kids()}</a>`;
    }
    const parentId = n.parentNode?.tagName === 'li' ? attr(n.parentNode, 'id') || '' : '';
    if (r.kind === 'none' && /^tab\d/.test(parentId)) {
      const targetId = '#' + parentId.replace(/^tab/, 'lotList');
      return `<a href="${targetId}"${at(['href', 'target'])}>${kids()}</a>`;
    }
    return `<span${at(['href', 'target'])}>${kids()}</span>`;
  }
  if (tag === 'img') {
    const src = attr(n, 'src') || attr(n, 'data-src');
    const r = resolveArchiveAsset(src, fromRel);
    // Critical for NetFront 3.5: omit unrecovered images cleanly so no 404 black-screens the browser!
    if (!r || r.missing) return '';
    copyIngameImage(r);
    return `<img src="${ingameAssetBase}img/${r.rel}"${at(['src', 'data-src', 'data-sp'])}>`;
  }
  if (VOID.has(tag)) return `<${tag}${at()}>`;
  return `<${tag}${at()}>${kids()}</${tag}>`;
}

// ---- extract main article container from archived HTML ------------------------------------
function articleOf(doc, isIngame) {
  if (isIngame) {
    const el = find(doc, (x) => x.tagName === 'div' && attr(x, 'id') === 'shopIngame')
      || find(doc, (x) => x.tagName === 'div' && hasClass(x, 'shopIngameBody'));
    return el ? [el] : [];
  }
  const pc = find(doc, (x) => x.tagName === 'div' && attr(x, 'id') === 'shopPcBody')
    || find(doc, (x) => x.tagName === 'div' && hasClass(x, '_parts_informationArticle'));
  return pc ? [pc] : [];
}

function titleOf(doc, rel) {
  const h1 = find(doc, (x) => x.tagName === 'h1' && hasClass(x, 'itemheaderInrTitle'))
    || find(doc, (x) => x.tagName === 'h1' && hasClass(x, 'title'))
    || find(doc, (x) => x.tagName === 'h1');
  if (h1) {
    const t = textOf(h1).replace(/\s+/g, ' ').trim();
    if (t) return t;
  }
  const t = find(doc, (x) => x.tagName === 'title');
  if (t) return textOf(t).split('｜')[0].trim();
  return docIdOf(rel);
}

// ---- read SOURCES.tsv dates ---------------------------------------------------------------
const sourcesMap = new Map();
for (const line of fs.readFileSync(path.join(archRoot, 'SOURCES.tsv'), 'utf8').split(/\r?\n/).slice(1)) {
  if (!line.trim()) continue;
  const [rel, snapUrl, ts] = line.split('\t');
  if (!rel.startsWith('shop/')) continue;
  sourcesMap.set(rel.slice('shop/'.length), {
    captured: ts ? `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}` : '',
    url: snapUrl || '',
    origPath: rel.replace(/\/index\.html$/, ''),
  });
}

// ---- parse official left menu from stone/top/index.html -----------------------------------
function readOfficialSidebar() {
  const stonePath = path.join(shopRoot, 'payment', 'stone', 'top', 'index.html');
  const raw = fs.readFileSync(stonePath, 'utf8');
  const doc = parse(raw);
  const nav = find(doc, (x) => x.tagName === 'div' && attr(x, 'id') === 'left-nav');
  const sections = [];
  for (const dl of walk(nav)) {
    if (dl.tagName !== 'dl') continue;
    const dt = (dl.childNodes || []).find((x) => x.tagName === 'dt');
    const read = dt ? find(dt, (x) => hasClass(x, 'read')) : null;
    const label = read ? textOf(read).replace(/\s+/g, ' ').trim() : '基本情報';
    const titleClass = (attr(read, 'class') || '').split(/\s+/).find((c) => c.startsWith('title_')) || 'title_shop';
    if (hasClass(dl, 'end')) continue; // SNS rendered by sidebar component
    const items = [];
    for (const dd of dl.childNodes || []) {
      if (dd.tagName !== 'dd') continue;
      for (const a of walk(dd)) {
        if (a.tagName !== 'a') continue;
        const r = resolveLink(attr(a, 'href'), 'payment/stone/top/index.html');
        if (r.kind === 'page') items.push({ docId: r.docId, label: textOf(a).replace(/\s+/g, ' ').trim() });
      }
    }
    if (items.length) sections.push({ label, titleClass, items });
  }
  return sections;
}

// ---- clean output directories -------------------------------------------------------------
fs.rmSync(docsDir, { recursive: true, force: true });
fs.rmSync(staticImg, { recursive: true, force: true });
fs.rmSync(ingameDir, { recursive: true, force: true });
fs.mkdirSync(docsDir, { recursive: true });
fs.mkdirSync(staticImg, { recursive: true });
fs.mkdirSync(ingameDir, { recursive: true });

// ---- port every archived shop page --------------------------------------------------------
const titles = {};
const dates = {};
const search = [];
const parsedDocs = {};

for (const rel of archivedHtmlFiles) {
  const isIngame = rel.startsWith('ingame/');
  const id = docIdOf(rel);
  const raw = fs.readFileSync(path.join(shopRoot, rel), 'utf8');
  const doc = parse(raw);
  const nodes = articleOf(doc, isIngame);
  const title = titleOf(doc, rel);
  titles[id] = title;
  parsedDocs[rel] = { doc, nodes, title, isIngame, id };

  const mdxBody = nodes.map((n) => jsx(n, rel)).join('').replace(/\n{2,}/g, '\n').trim();
  const wrapped = `<div className=${JSON.stringify('contents ' + (isIngame ? 'shop-ingame-doc' : 'shop-pc-doc'))}>\n${mdxBody}\n</div>`;
  const outPath = path.join(docsDir, id + '.mdx');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    ['---', `id: ${JSON.stringify(posixpath.basename(id))}`, `title: ${JSON.stringify(title)}`, `slug: ${JSON.stringify('/' + id)}`, 'hide_title: true', 'custom_edit_url: null', '---', '', `{/* Ported from archive/shop/${rel} by tools/port.mjs */}`, '', wrapped, ''].join('\n'),
  );

  if (sourcesMap.has(rel)) dates[id] = sourcesMap.get(rel);
  search.push({ id, title, text: nodes.map(textOf).join(' ').replace(/\s+/g, ' ').trim() });
  report.pages.push(id);
}

// Landing doc `docs/index.mdx` (mirrors payment/stone/top/index.html)
{
  const stone = parsedDocs['payment/stone/top/index.html'];
  const mdxBody = stone.nodes.map((n) => jsx(n, 'payment/stone/top/index.html')).join('').replace(/\n{2,}/g, '\n').trim();
  const wrapped = `<div className="contents shop-pc-doc">\n${mdxBody}\n</div>`;
  fs.writeFileSync(
    path.join(docsDir, 'index.mdx'),
    ['---', 'id: "index"', 'title: "ショップ＆グッズ"', 'slug: "/"', 'hide_title: true', 'custom_edit_url: null', '---', '', '{/* Landing page mirroring archive/shop/payment/stone/top/index.html */}', '', wrapped, ''].join('\n'),
  );
  if (sourcesMap.has('payment/stone/top/index.html')) dates.index = sourcesMap.get('payment/stone/top/index.html');
}

// ---- build sidebar and frame breadcrumbs --------------------------------------------------
const placed = new Set(['payment/stone/top']);
const official = readOfficialSidebar();
const sidebar = [{ type: 'doc', id: 'index', label: 'トップ（黄金石とは）' }];
const frames = { index: { sectionLabel: 'ショップ＆グッズ', titleClass: 'title_shop', crumbs: [] } };

for (const sec of official) {
  const catItems = [];
  for (const it of sec.items) {
    if (it.docId === 'payment/stone/top') continue;
    placed.add(it.docId);
    catItems.push({ type: 'doc', id: it.docId, label: it.label });
    frames[it.docId] = {
      sectionLabel: sec.label,
      titleClass: sec.titleClass,
      crumbs: [{ label: sec.label, id: sec.items[0]?.docId }, { label: it.label }],
    };
  }
  if (catItems.length) {
    sidebar.push({
      type: 'category',
      label: sec.label,
      collapsible: true,
      collapsed: false,
      className: `section sprite-head ${sec.titleClass}`,
      items: catItems,
    });
  }
}

// Remaining payment/* pages grouped into Goods & Treasure Lots
const goodsDocs = [];
const lotDocs = [];
const extraPayment = [];
for (const id of allDocIds) {
  if (!id.startsWith('payment/') || placed.has(id)) continue;
  placed.add(id);
  const label = titles[id];
  if (id.startsWith('payment/goods/')) {
    goodsDocs.push({ type: 'doc', id, label });
    frames[id] = { sectionLabel: 'グッズ', titleClass: 'title_goods', crumbs: [{ label: 'グッズ', id: 'payment/goods/package' }, { label }] };
  } else if (id.startsWith('payment/lot/')) {
    lotDocs.push({ type: 'doc', id, label });
    frames[id] = { sectionLabel: 'トレジャーズロット', titleClass: 'title_lot', crumbs: [{ label: 'トレジャーズロット一覧', id: 'payment/lot/top' }, { label }] };
  } else {
    extraPayment.push({ type: 'doc', id, label });
    frames[id] = { sectionLabel: 'ショップ＆グッズ', titleClass: 'title_shop', crumbs: [{ label: 'その他（Web）' }, { label }] };
  }
}
if (goodsDocs.length) {
  sidebar.push({ type: 'category', label: 'グッズ', collapsible: true, collapsed: true, className: 'section sprite-head title_goods', items: goodsDocs });
}
if (lotDocs.length) {
  lotDocs.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
  sidebar.push({ type: 'category', label: 'トレジャーズロット履歴', collapsible: true, collapsed: true, className: 'section', items: lotDocs });
}
if (extraPayment.length) {
  sidebar.push({ type: 'category', label: 'その他（Web）', collapsible: true, collapsed: true, className: 'section', items: extraPayment });
}

// All 29 ingame/* pages
const ingameDocs = [...allDocIds].filter((id) => id.startsWith('ingame/')).sort().map((id) => {
  const label = titles[id];
  frames[id] = { sectionLabel: 'インゲームショップ', titleClass: 'title_shop', crumbs: [{ label: 'インゲーム詳細ページ', id: 'ingame/course/1' }, { label }] };
  return { type: 'doc', id, label };
});
if (ingameDocs.length) {
  sidebar.push({ type: 'category', label: 'インゲーム詳細ページ', collapsible: true, collapsed: true, className: 'section', items: ingameDocs });
}

// ---- copy frame images for Docusaurus + generate shop.generated.css -----------------------
const FRAME_IMAGES = [
  '/common/img/bg/common.jpg',
  '/common/img/parts/_parts_ui_globalnavi_bg2.png',
  '/common/img/parts/_parts_ui_globalnavi_border.png',
  '/common/img/parts/_parts_ui_globalnavi_pankuzu_arrow.png',
  '/common/img/parts/_parts_border.gif',
  '/common/img/parts/_deco_lightingHead2.jpg',
  '/common/img/parts/_parts_ui_btn.png',
  '/common/img/parts/_parts_leftMenu_over.jpg',
  '/common/img/parts/_parts_ui_pageTop_m@2x.png',
  '/common/img/parts/_parts_ui_title@2x.png',
  '/common/img/parts/_parts_ui_breadcrumb_prev.png',
  '/common/img/parts/_parts_ui_breadcrumb_next.png',
  '/common/img/icon/icon-sns2.png',
  '/shop/img/parts/_parts_leftClm_head.jpg',
  '/shop/img/parts/_parts_ui_title@2x.png',
  '/search/img/glass.jpg',
];
for (const u of FRAME_IMAGES) {
  const r = resolveArchiveAsset(u, 'index.html');
  if (!r || r.missing) throw new Error(`missing frame image: ${u}`);
  copyWebImage(r);
}

function rewriteCssUrls(cssText, fromRel, imgPrefix, copyFn) {
  return cssText.replace(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g, (_, u) => {
    const r = resolveArchiveAsset(u, fromRel);
    if (!r || r.missing) {
      note(report.missingImages, r?.missing || u, fromRel);
      return 'none';
    }
    copyFn(r);
    return `url(${imgPrefix}${r.rel})`;
  });
}

// Extract shop/article/noteBox/lot rules from archive/common/css/parts.css
const partsCssRaw = fs.readFileSync(path.join(archRoot, 'common', 'css', 'parts.css'), 'utf8');
const sliceBetween = (txt, startMarker, endMarker) => {
  const m = txt.indexOf(startMarker);
  if (m < 0) return '';
  const i = Math.max(0, txt.lastIndexOf('/*', m));
  const e = endMarker ? txt.indexOf(endMarker, m) : -1;
  const j = e >= 0 ? Math.max(i, txt.lastIndexOf('/*', e)) : txt.length;
  return txt.slice(i, j > i ? j : txt.length);
};
const partsSubset = [
  sliceBetween(partsCssRaw, '$_parts_informationArticle', '$_parts_informationBannerSlider'),
  sliceBetween(partsCssRaw, '$_parts_icon_element', '$_parts_ui_maintenanceWindow'),
  sliceBetween(partsCssRaw, '$_parts_ui_noteBox', '$parts_ui_g_stoene_acqLogList'),
  sliceBetween(partsCssRaw, '$_parts_ui_noteIcon', '$_parts_ui_cautionBox'),
  sliceBetween(partsCssRaw, '$_parts_ui_statusList', '$_parts_ui_globalnavi'),
].join('\n');
const shopLayoutRaw = fs.readFileSync(path.join(shopRoot, 'css', 'shop.layout.css'), 'utf8');

const webCss = [
  '/* Generated by tools/port.mjs from archive/common/css/parts.css and archive/shop/css/shop.layout.css. */',
  rewriteCssUrls(partsSubset, '/common/css/parts.css', '/img/', copyWebImage),
  rewriteCssUrls(shopLayoutRaw, '/shop/css/shop.layout.css', '/img/', copyWebImage),
].join('\n');
fs.writeFileSync(path.join(root, 'src', 'css', 'shop.generated.css'), webCss);

// ---- NetFront 3.5 in-game HTML 4.01 build (static/ingame/**) -------------------------------
const ingameCssRaw = [
  '/* NetFront 3.5 stylesheet generated by tools/port.mjs */',
  'body { margin: 0; padding: 0; background: #191919; color: #d5d4d4; font-family: "メイリオ", Meiryo, "ＭＳ Ｐゴシック", sans-serif; font-size: 13px; line-height: 1.5; }',
  'a { color: #a39a72; text-decoration: underline; }',
  'img { border: 0; max-width: 100%; height: auto; }',
  'ul, ol { margin: 0 0 8px 18px; padding: 0; }',
  'hr { border: 0; height: 1px; background: #464444; margin: 12px 0; }',
  '.consoleHide { display: none; }',
  '.shopIngameBody { width: 450px; margin: 0 auto; padding: 12px 10px 20px; }',
  '.shopAttentionBody { width: 450px; margin: 0 auto; padding: 12px 10px 20px; }',
  rewriteCssUrls(partsSubset, '/common/css/parts.css', `${ingameAssetBase}img/`, copyIngameImage),
  rewriteCssUrls(shopLayoutRaw, '/shop/css/shop.layout.css', `${ingameAssetBase}img/`, copyIngameImage),
  '._parts_informationArticle img { max-width: 450px; }',
  '#shopIngame ._parts_informationArticle img { max-width: 450px; }',
  '._parts_ui_noteBox { margin: 10px 0; padding: 10px; background: #3c0312; border: 2px solid #f40442; color: #fff; }',
  '._parts_ui_noteBox p.ttl { margin: 0 0 6px; padding: 0; position: static; font-weight: bold; color: #f40442; }',
  '._parts_ui_noteBox .read { position: static; }',
].join('\n');
fs.writeFileSync(path.join(ingameDir, 'ingame.css'), ingameCssRaw);

const renderIngamePage = (title, bodyHtml) => `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html lang="ja">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<title>${escHtml(title)}</title>
<link rel="stylesheet" type="text/css" href="${ingameAssetBase}ingame.css">
</head>
<body bgcolor="#191919" text="#d5d4d4">
${bodyHtml}
</body>
</html>
`;

// 1. All 29 archived ingame/* pages
for (const rel of archivedHtmlFiles.filter((r) => r.startsWith('ingame/'))) {
  const { nodes, title } = parsedDocs[rel];
  const subRel = rel.slice('ingame/'.length);
  const out = path.join(ingameDir, subRel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const bodyHtml = nodes.map((n) => htmlIngame(n, rel)).join('');
  fs.writeFileSync(out, renderIngamePage(title, bodyHtml));
}

// 2. Endpoint pages for DDON URL types (2, 4, 5, 8, 9/10/19, 17, category banner)
{
  const stone = parsedDocs['payment/stone/top/index.html'];
  const stoneBody = `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopIngameBody">${stone.nodes.map((n) => htmlIngame(n, 'payment/stone/top/index.html')).join('')}</div></div></div>`;
  fs.writeFileSync(path.join(ingameDir, 'index.html'), renderIngamePage('ショップ＆グッズ｜黄金石とは', stoneBody));

  // Type 4: confirm.html (from course/1 notes + caution)
  const c1 = parsedDocs['ingame/course/1/index.html'].doc;
  const notesBox = find(c1, (x) => x.tagName === 'div' && attr(x, 'id') === 'notes');
  const cautionBox = find(c1, (x) => x.tagName === 'div' && attr(x, 'id') === 'caution');
  const confirmBody = `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopAttentionBody">${notesBox ? htmlIngame(notesBox, 'ingame/course/1/index.html') : ''}${cautionBox ? htmlIngame(cautionBox, 'ingame/course/1/index.html') : ''}</div></div></div>`;
  fs.writeFileSync(path.join(ingameDir, 'confirm.html'), renderIngamePage('ご購入前の確認・ご注意', confirmBody));

  // Type 5: dialog.html (terms & lot caution)
  const lotTop = parsedDocs['ingame/lot/top/index.html'].doc;
  const lotNotes = find(lotTop, (x) => x.tagName === 'div' && attr(x, 'id') === 'notes');
  const lotCaution = find(lotTop, (x) => x.tagName === 'div' && attr(x, 'id') === 'caution');
  const dialogBody = `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopAttentionBody">${lotNotes ? htmlIngame(lotNotes, 'ingame/lot/top/index.html') : ''}${lotCaution ? htmlIngame(lotCaution, 'ingame/lot/top/index.html') : ''}</div></div></div>`;
  fs.writeFileSync(path.join(ingameDir, 'dialog.html'), renderIngamePage('ご利用上の注意', dialogBody));

  // Type 8: charge.html
  const chargeBody = `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopIngameBody"><h2 class="purpose">黄金石・CAPチャージ</h2><p class="mb10">このサーバーでは課金決済は行われません。黄金石や各コースの詳細はショップ一覧からご覧いただけます。</p><p><a href="${ingameAssetBase}index.html">黄金石・利用可能サービス一覧へ</a></p></div></div></div>`;
  fs.writeFileSync(path.join(ingameDir, 'charge.html'), renderIngamePage('CAPチャージ', chargeBody));

  // Types 9, 10, 19: cog.html
  const cogBody = `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopIngameBody"><h2 class="purpose">ショップインフォメーション</h2><p class="mb10">DDON オンラインショップのご案内ページです。</p><p><a href="${ingameAssetBase}index.html">黄金石・利用可能サービス一覧へ</a></p></div></div></div>`;
  fs.writeFileSync(path.join(ingameDir, 'cog.html'), renderIngamePage('オンラインショップ情報', cogBody));

  // 134x520 category vertical banner
  const lotIcon = resolveArchiveAsset('/shop/img/payment/icon_lot.png', 'index.html');
  if (lotIcon && !lotIcon.missing) copyIngameImage(lotIcon);
  const bannerBody = `<div style="width:130px;padding:8px 2px;text-align:center;">${lotIcon && !lotIcon.missing ? `<img src="${ingameAssetBase}img/${lotIcon.rel}" width="64" height="64" alt=""><br>` : ''}<strong style="color:#a39a72;font-size:12px;">Online Shop</strong></div>`;
  fs.writeFileSync(path.join(ingameDir, 'banner.html'), renderIngamePage('カテゴリ', bannerBody));

  // Type 17: 610x220 event banner
  const eventBody = `<div style="padding:12px;text-align:center;"><h2 style="color:#a39a72;font-size:16px;margin:0 0 6px;">Dragon's Dogma Online</h2><p style="margin:0;color:#dad7d7;font-size:13px;">レスタニアへようこそ</p></div>`;
  fs.writeFileSync(path.join(ingameDir, 'event-banner.html'), renderIngamePage('イベント情報', eventBody));
}

// 3. mapping.json for ddon-s2-server (/web/shop/item?category=...&id=... / lineupid=...)
const mapping = {
  categories: {
    '1': {
      '1': 'course/1/index.html',
      '2': 'course/2/index.html',
      '3': 'course/3/index.html',
      '4': 'course/4/index.html',
      '9': 'course/9/index.html',
    },
    '3': { default: 'pawn/top/index.html' },
    '8': { default: 'voice/top/index.html' },
  },
  lineups: {},
  fallback: 'index.html',
  confirm_fallback: 'confirm.html',
};
fs.writeFileSync(path.join(ingameDir, 'mapping.json'), JSON.stringify(mapping, null, 2) + '\n');

// 4. Verify NetFront asset integrity inside static/ingame/
const badIngameRefs = [];
const checkHtmlDir = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) checkHtmlDir(f);
    else if (/\.(html?|css)$/i.test(e.name)) {
      const txt = fs.readFileSync(f, 'utf8');
      for (const m of txt.matchAll(/(?:src|href)=["']([^"']+)["']|url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
        const u = (m[1] || m[2]).split('#')[0].split('?')[0];
        if (!u) continue;
        if (/^(?:https?:)?\/\//i.test(u)) {
          badIngameRefs.push(`${path.relative(ingameDir, f)}: external ${u}`);
          continue;
        }
        if (u.startsWith(ingameAssetBase)) {
          const target = path.join(ingameDir, u.slice(ingameAssetBase.length));
          if (!fs.existsSync(target)) badIngameRefs.push(`${path.relative(ingameDir, f)}: missing ${u}`);
        }
      }
    }
  }
};
checkHtmlDir(ingameDir);
if (badIngameRefs.length) {
  throw new Error(`NetFront integrity check failed:\n  ${badIngameRefs.join('\n  ')}`);
}

// ---- write generated JSON files and MISSING.md --------------------------------------------
fs.mkdirSync(path.join(root, 'src', 'data'), { recursive: true });
fs.writeFileSync(path.join(root, 'sidebars.generated.json'), JSON.stringify({ shop: sidebar }, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'src', 'data', 'frame.generated.json'), JSON.stringify(frames, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'src', 'data', 'dates.generated.json'), JSON.stringify(dates, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'static', 'search-index.json'), JSON.stringify(search));

const lines = [
  '# What the port could not carry',
  '',
  'Written by `npm run port` (`tools/port.mjs`); the archive never captured these assets or pages on Wayback Machine (`members.dd-on.jp` cut-off `2019-12-20`). In `static/ingame/`, missing images and scripts are omitted so NetFront 3.5 never stalls.',
  '',
];
const table = (heading, map) => {
  lines.push(`## ${heading} (${map.size})`, '', '| target | referenced by |', '| --- | --- |');
  for (const [k, v] of [...map].sort()) lines.push(`| \`${k}\` | ${[...v].sort().join(', ')} |`);
  lines.push('');
};
table('Missing images / assets', report.missingImages);
table('Missing pages', report.missingPages);
table('External links (kept as text, no request)', report.external);
fs.writeFileSync(path.join(root, 'MISSING.md'), lines.join('\n'));

console.log(`${report.pages.length} shop pages ported (${copiedWeb.size} web images, ${copiedIngame.size} ingame images), ${report.missingImages.size} missing images, ${report.missingPages.size} missing pages, ${report.external.size} external links`);
