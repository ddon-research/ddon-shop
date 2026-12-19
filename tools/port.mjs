// Ports the archived DDON Shop & Goods pages (archive/shop/**) to:
//   1. Docusaurus MDX docs (docs/**, sidebars.generated.json, src/data/*.generated.json, static/img/**)
//   2. Self-contained NetFront 3.5 HTML 4.01 in-game site (static/ingame/** -> build-server/ingame/**)
// Run: node tools/port.mjs (or via npm run port / build:server).
import crypto from 'node:crypto';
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
const i18nDir = path.join(root, 'i18n', 'en');
const enDocsDir = path.join(i18nDir, 'docusaurus-plugin-content-docs', 'current');
const staticImg = path.join(root, 'static', 'img');
const ingameDir = path.join(root, 'static', 'ingame');
const ingameEnDir = path.join(root, 'static', 'ingame-en');
const ingameImg = path.join(ingameDir, 'img');
const ingameAssetBase = (process.env.DDON_SHOP_INGAME_BASE || '/ddon-shop/ingame/').replace(/\/?$/, '/');
const webBaseUrl = (process.env.DDON_SHOP_BASE_URL || '/ddon-shop/').replace(/\/?$/, '/');
const isServerBuild = process.env.DDON_SHOP_BASE_URL === '/web/shop/' || ingameAssetBase === '/web/shop/';
const ingameEnAssetBase = (process.env.DDON_SHOP_INGAME_EN_BASE || (isServerBuild ? '/web/shop/en/' : webBaseUrl + 'ingame-en/')).replace(/\/?$/, '/');
const manualWebBase = (process.env.DDON_MANUAL_WEB_BASE || (isServerBuild ? '/web/manual/' : 'https://ddon-research.github.io/ddon-manual/')).replace(/\/?$/, '/');
const manualEnWebBase = (process.env.DDON_MANUAL_EN_WEB_BASE || (isServerBuild ? '/web/manual/en/' : 'https://ddon-research.github.io/ddon-manual/en/')).replace(/\/?$/, '/');
const manualIngameBase = (process.env.DDON_MANUAL_INGAME_BASE || (ingameAssetBase === '/web/shop/' ? '/web/manual/nojs/' : '/ddon-manual/')).replace(/\/?$/, '/');
const manualEnIngameBase = (process.env.DDON_MANUAL_EN_INGAME_BASE || (ingameAssetBase === '/web/shop/' ? '/web/manual/nojs-en/' : '/ddon-manual/nojs-en/')).replace(/\/?$/, '/');
const membersWebBase = (process.env.DDON_MEMBERS_WEB_BASE || 'https://ddon-research.github.io/ddon-members/').replace(/\/?$/, '/');
const membersEnWebBase = (process.env.DDON_MEMBERS_EN_WEB_BASE || 'https://ddon-research.github.io/ddon-members/en/').replace(/\/?$/, '/');
const LIVE_MEMBERS_ROUTES = new Set([
  'info/detail/2/1110',
  'info/detail/2/1433',
  'info/detail/2/1712',
  'info/detail/2/2131',
  'info/detail/4/451',
  'info/detail/4/945',
  'support/inquiry',
  'info/special/app_companion/top',
]);
const LIVE_MEMBERS_ALIASES = new Map([
  ['info/detail/2/122', 'info/detail/0/122'],
  ['info/detail/2/1268', 'info/detail/0/1268'],
  ['info/detail/2/1269', 'info/detail/0/1269'],
]);

const ytStatusPath = path.join(root, 'src', 'data', 'youtube-status.json');
const ytStatus = fs.existsSync(ytStatusPath)
  ? JSON.parse(fs.readFileSync(ytStatusPath, 'utf8'))
  : { videos: {}, channels: {} };

function resolveYoutubeUrl(rawUrl) {
  const vm = /^(?:https?:)?\/\/(?:www\.|m\.)?(?:youtube\.com\/watch\?[^"'`\s]*?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/i.exec(rawUrl);
  if (vm) {
    const vid = vm[1];
    const entry = ytStatus.videos?.[vid];
    const canonical = `https://www.youtube.com/watch?v=${vid}`;
    const isLive = entry ? !!entry.live : true;
    return {
      isYoutube: true,
      isLive,
      url: isLive ? canonical : `https://web.archive.org/web/*/${canonical}`,
      title: entry?.title || '',
    };
  }
  const cm = /^(?:https?:)?\/\/(?:www\.)?youtube\.com\/user\/([A-Za-z0-9_-]+)/i.exec(rawUrl);
  if (cm) {
    const cname = cm[1];
    const canonical = `https://www.youtube.com/user/${cname}`;
    const isLive = ytStatus.channels?.[cname] !== undefined ? !!ytStatus.channels[cname] : true;
    return {
      isYoutube: true,
      isLive,
      url: isLive ? canonical : `https://web.archive.org/web/*/${canonical}`,
      title: '',
    };
  }
  return { isYoutube: false };
}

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

const recoveredShopRoot = path.join(recoveredRoot, 'shop');
const archivedSet = new Set(archivedHtmlFiles);
const recoveredHtmlFiles = fs.existsSync(recoveredShopRoot)
  ? walkFiles(recoveredShopRoot)
      .filter((p) => p.endsWith('.html'))
      .map((p) => path.relative(recoveredShopRoot, p).replace(/\\/g, '/'))
      .filter((rel) => !archivedSet.has(rel))
      .sort()
  : [];
const sourceFileMap = new Map([
  ...archivedHtmlFiles.map((rel) => [rel, path.join(shopRoot, rel)]),
  ...recoveredHtmlFiles.map((rel) => [rel, path.join(recoveredShopRoot, rel)]),
]);
const allHtmlFiles = [...sourceFileMap.keys()].sort();

const docIdOf = (rel) => rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
const allDocIds = new Set(allHtmlFiles.map(docIdOf));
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
    const m = /^https?:\/\/members\.dd-on\.jp(?::80)?(\/(?:shop|manual|info|support)(?:\/[^?#]*)?)(?:[?#](.*))?$/i.exec(trimmed);
    if (!m) return { kind: 'external', to: trimmed };
    // Rewrite members.dd-on.jp/shop/... or /manual/... or live /info|support/... links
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
  if (resolved.startsWith('/info/') || resolved.startsWith('/support/')) {
    const subPath = resolved.slice(1).replace(/\/index\.html$/i, '').replace(/\.html$/i, '').replace(/\/$/, '');
    const targetSub = LIVE_MEMBERS_ALIASES.get(subPath) || (LIVE_MEMBERS_ROUTES.has(subPath) ? subPath : null);
    if (targetSub) {
      return { kind: 'members', subPath: targetSub, frag: frag ? '#' + frag : '' };
    }
    return { kind: 'missing', to: resolved };
  }
  if (resolved.startsWith('/shop/')) {
    const id = resolved.slice('/shop/'.length).replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
    if (allDocIds.has(id)) {
      if (id.startsWith('ingame/')) {
        return { kind: 'ingame', subPath: id.slice('ingame/'.length), frag: frag ? '#' + frag : '', docId: id };
      }
      return { kind: 'page', to: '/' + id + (frag ? '#' + frag : ''), docId: id };
    }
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
    const rawVal = CTX && TRANSLATED_ATTRS.has(a.name) && JA.test(a.value) ? translateLabel(a.value) : a.value;
    if (a.name === 'style') out.push(`style=${styleObject(rawVal)}`);
    else if (/[\n\r\t"\\]/.test(rawVal)) out.push(`${name}={${JSON.stringify(rawVal)}}`);
    else out.push(`${name}=${JSON.stringify(rawVal)}`);
  }
  return out.length ? ' ' + out.join(' ') : '';
}

// ---- the English locale: segments and their translations -----------------------------------
// Mirrors ddon-manual/tools/port.mjs: inline runs holding Japanese become hashed segments.
const JA = /[　-ヿ㐀-鿿＀-￯]/;
const INLINE = new Set(['a', 'span', 'strong', 'b', 'em', 'i', 'u', 'br', 'img', 'font', 'small', 'big', 'sup', 'sub', 's', 'svg', 'label', 'input']);
const TRANSLATED_ATTRS = new Set(['alt', 'title', 'placeholder']);
const isInline = (n) => n.nodeName === '#text' || n.nodeName === '#comment'
  || (INLINE.has(n.tagName) && (n.tagName === 'svg' || (n.childNodes || []).every(isInline)));
const keyOf = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const EN = new Map();
for (const f of fs.existsSync(path.join(i18nDir, 'text')) ? fs.readdirSync(path.join(i18nDir, 'text')).sort() : []) {
  if (!f.endsWith('.tsv')) continue;
  for (const line of fs.readFileSync(path.join(i18nDir, 'text', f), 'utf8').split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const tab = line.indexOf('\t');
    if (tab < 0) throw new Error(`i18n/en/text/${f}: no tab in: ${line}`);
    EN.set(line.slice(0, tab), line.slice(tab + 1));
  }
}
const SEEN = new Map();
let CTX = null;
const MISSING_BY_PAGE = [];
const seenSegment = (src, page) => {
  const key = keyOf(src);
  if (!SEEN.has(key)) SEEN.set(key, { src, page });
  return key;
};

function translateLabel(ja, page = CTX?.page || '_labels') {
  const src = ja.replace(/\s+/g, ' ').trim();
  if (!JA.test(src)) return src;
  const en = EN.get(seenSegment(src, page));
  if (en == null) {
    if (CTX) { CTX.missing++; MISSING_BY_PAGE.push(`${CTX.page}\t${keyOf(src)}\t${src}`); }
    return ja;
  }
  return en;
}

function runsOf(kids) {
  const runs = [];
  let run = null;
  for (const c of kids) {
    if (isInline(c)) { if (!run) runs.push(run = []); run.push(c); } else { run = null; runs.push([c]); }
  }
  return runs;
}

function segmentOf(run) {
  const els = [];
  const enc = (n) => {
    if (n.nodeName === '#text') return n.value.replace(/\s+/g, ' ');
    if (n.nodeName === '#comment') return '';
    els.push(n);
    const k = els.length;
    if (!JA.test(textOf(n)) || n.tagName === 'svg') return `<${k}/>`;
    return `<${k}>${(n.childNodes || []).map(enc).join('')}</${k}>`;
  };
  const full = run.map(enc).join('');
  return { src: full.trim(), lead: /^\s/.test(full), trail: /\s$/.test(full), els };
}

function parseEn(en, els, key) {
  const rootNode = { kids: [] };
  const stack = [rootNode];
  for (const tok of en.split(/(<\/?\d+\/?>)/)) {
    if (!tok) continue;
    const m = /^<(\/?)(\d+)(\/?)>$/.exec(tok);
    if (!m) { stack.at(-1).kids.push(tok); continue; }
    const k = Number(m[2]);
    if (!els[k - 1]) throw new Error(`i18n/en/text: ${key}: tag ${k} is not in the segment`);
    if (m[3]) stack.at(-1).kids.push({ k, closed: true });
    else if (!m[1]) { const node = { k, kids: [] }; stack.at(-1).kids.push(node); stack.push(node); }
    else if (stack.pop().k !== k) throw new Error(`i18n/en/text: ${key}: tag ${k} closes out of order`);
  }
  if (stack.length !== 1) throw new Error(`i18n/en/text: ${key}: a tag is not closed`);
  return rootNode.kids;
}

const JSX_R = { node: (n, page, override) => jsx(n, page, override), text: (s) => text(s) };
function translateRun(run, page, r = JSX_R) {
  const nodeFn = r.node;
  const textFn = r.text;
  const seg = segmentOf(run);
  if (!JA.test(seg.src)) return run.map((c) => nodeFn(c, page)).join('');
  const key = seenSegment(seg.src, CTX.page);
  const en = EN.get(key);
  if (en == null) {
    CTX.missing++;
    MISSING_BY_PAGE.push(`${CTX.page}\t${key}\t${seg.src}`);
    CTX.raw = true;
    const ja = run.map((c) => nodeFn(c, page)).join('');
    CTX.raw = false;
    return ja;
  }
  const draw = (nodes) => nodes.map((x) => {
    if (typeof x === 'string') return textFn(x);
    const el = seg.els[x.k - 1];
    return x.closed ? nodeFn(el, page) : nodeFn(el, page, () => draw(x.kids));
  }).join('');
  return (seg.lead ? ' ' : '') + draw(parseEn(en, seg.els, key)) + (seg.trail ? ' ' : '');
}

function jsxChildren(n, fromRel) {
  const kids = n.childNodes || [];
  if (!CTX || CTX.raw || n.tagName === 'style' || n.tagName === 'svg') return kids.map((c) => jsx(c, fromRel)).join('');
  return runsOf(kids).map((run) => (isInline(run[0]) ? translateRun(run, fromRel, JSX_R) : jsx(run[0], fromRel))).join('');
}

function jsx(n, fromRel, override) {
  if (n.nodeName === '#text') return NO_TEXT.has(n.parentNode?.tagName) && !n.value.trim() ? '' : text(n.value);
  if (n.nodeName === '#comment') return '';
  const tag = n.tagName;
  if (!tag) return jsxChildren(n, fromRel);
  if (tag === 'script') {
    const s = (attr(n, 'src') || '').split('?')[0];
    if (s.endsWith('/notes.js') && notesFragment) {
      return jsxChildren({ childNodes: notesFragment.childNodes || [], tagName: 'div' }, '/shop/');
    }
    if (!attr(n, 'src')) {
      const scriptText = textOf(n);
      const lotHtml = expandLotScript(scriptText);
      if (lotHtml) {
        return jsxChildren({ childNodes: parseFragment(lotHtml).childNodes || [], tagName: 'div' }, fromRel);
      }
      const ym = /setYoutubeMovie\(\s*["']([A-Za-z0-9_-]{11})["']\s*\)/.exec(scriptText);
      if (ym) {
        const vid = ym[1];
        const yt = resolveYoutubeUrl(`https://www.youtube.com/watch?v=${vid}`);
        if (yt.isLive) {
          return `<div className="youtubeBox"><iframe src=${JSON.stringify(`https://www.youtube-nocookie.com/embed/${vid}?rel=0`)} title=${JSON.stringify(CTX ? 'YouTube Video' : (yt.title || vid))} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" /></div>`;
        }
        if (CTX) {
          return `<div className="youtube-movie-placeholder">YouTube Video (<code>${vid}</code> / unavailable) — <a href=${JSON.stringify(yt.url)} target="_blank" rel="noopener noreferrer">Wayback Machine</a></div>`;
        }
        return `<div className="youtube-movie-placeholder">YouTube動画 (<code>${vid}</code> / 非公開・削除済み) — <a href=${JSON.stringify(yt.url)} target="_blank" rel="noopener noreferrer">Wayback Machine</a></div>`;
      }
    }
    return '';
  }
  if (tag === 'noscript' || tag === 'style' || tag.includes(':')) return '';
  const kids = override || (() => jsxChildren(n, fromRel));
  if (tag === 'a') {
    const r = resolveLink(attr(n, 'href'), fromRel);
    const rest = attrs(n, ['href', 'target']);
    if (r.kind === 'page') return `<Link to=${JSON.stringify(r.to)}${rest}>${kids()}</Link>`;
    if (r.kind === 'ingame') {
      const base = CTX ? ingameEnAssetBase : webBaseUrl + 'ingame/';
      return `<a href=${JSON.stringify(base + r.subPath + '/' + r.frag)}${rest}>${kids()}</a>`;
    }
    if (r.kind === 'manual') {
      const mBase = CTX ? manualEnWebBase : manualWebBase;
      const targetUrl = mBase + r.slug + r.frag;
      return mBase.startsWith('/')
        ? `<a href=${JSON.stringify(targetUrl)}${rest}>${kids()}</a>`
        : `<a href=${JSON.stringify(targetUrl)} target="_blank" rel="noopener noreferrer"${rest}>${kids()}</a>`;
    }
    if (r.kind === 'members') {
      const mBase = CTX ? membersEnWebBase : membersWebBase;
      return `<a href=${JSON.stringify(mBase + r.subPath + r.frag)} target="_blank" rel="noopener noreferrer"${rest}>${kids()}</a>`;
    }
    if (r.kind === 'anchor') return `<a href=${JSON.stringify(r.to)}${rest}>${kids()}</a>`;
    if (r.kind === 'missing') {
      note(report.missingPages, r.to, fromRel);
      return `<MissingLink page=${JSON.stringify(r.to)}>${kids()}</MissingLink>`;
    }
    if (r.kind === 'external') {
      note(report.external, r.to, fromRel);
      const yt = resolveYoutubeUrl(r.to);
      if (yt.isYoutube) {
        return `<a className="external-link" href=${JSON.stringify(yt.url)} target="_blank" rel="noopener noreferrer"${rest}>${kids()}</a>`;
      }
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
const HTML_R = { node: (n, page, override) => htmlIngame(n, page, override), text: escHtml };
function htmlIngameChildren(n, fromRel) {
  const kids = n.childNodes || [];
  if (!CTX || CTX.raw || n.tagName === 'style' || n.tagName === 'svg') return kids.map((c) => htmlIngame(c, fromRel)).join('');
  return runsOf(kids).map((run) => (isInline(run[0]) ? translateRun(run, fromRel, HTML_R) : htmlIngame(run[0], fromRel))).join('');
}
function htmlIngame(n, fromRel, override) {
  if (n.nodeName === '#text') return escHtml(n.value);
  if (n.nodeName === '#comment') return '';
  const tag = n.tagName;
  if (!tag) return htmlIngameChildren(n, fromRel);
  if (tag === 'script') {
    const s = (attr(n, 'src') || '').split('?')[0];
    if (s.endsWith('/notes.js') && notesFragment) {
      return htmlIngameChildren({ childNodes: notesFragment.childNodes || [], tagName: 'div' }, '/shop/');
    }
    if (!attr(n, 'src')) {
      const lotHtml = expandLotScript(textOf(n));
      if (lotHtml) {
        return htmlIngameChildren({ childNodes: parseFragment(lotHtml).childNodes || [], tagName: 'div' }, fromRel);
      }
    }
    return '';
  }
  if (tag === 'noscript' || tag === 'style' || tag.includes(':')) return '';
  const kids = override || (() => htmlIngameChildren(n, fromRel));
  const valOf = (a) => (CTX && TRANSLATED_ATTRS.has(a.name) && JA.test(a.value) ? translateLabel(a.value) : a.value);
  const at = (skip = []) => (n.attrs || [])
    .filter((a) => !skip.includes(a.name) && !SKIP_ATTR.has(a.name) && !a.name.startsWith('on') && !a.name.includes(':'))
    .map((a) => ` ${a.name}="${valOf(a).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`)
    .join('');
  if (tag === 'a') {
    const r = resolveLink(attr(n, 'href'), fromRel);
    if (r.kind === 'anchor') return `<a href="${r.to}"${at(['href', 'target'])}>${kids()}</a>`;
    if (r.kind === 'manual') {
      const mBase = CTX ? manualEnIngameBase : manualIngameBase;
      const targetUrl = mBase.endsWith('/nojs/') || mBase.endsWith('/nojs-en/')
        ? mBase + (r.slug ? `${r.slug}.html` : 'index.html') + r.frag
        : mBase + r.slug + r.frag;
      return `<a href="${targetUrl}"${at(['href', 'target'])}>${kids()}</a>`;
    }
    if (r.kind === 'ingame') {
      const pageBase = CTX ? ingameEnAssetBase : ingameAssetBase;
      return `<a href="${pageBase}${r.subPath}/index.html${r.frag}"${at(['href', 'target'])}>${kids()}</a>`;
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
fs.rmSync(enDocsDir, { recursive: true, force: true });
fs.rmSync(staticImg, { recursive: true, force: true });
fs.rmSync(ingameDir, { recursive: true, force: true });
fs.rmSync(ingameEnDir, { recursive: true, force: true });
fs.mkdirSync(docsDir, { recursive: true });
fs.mkdirSync(enDocsDir, { recursive: true });
fs.mkdirSync(staticImg, { recursive: true });
fs.mkdirSync(ingameDir, { recursive: true });

// ---- port every archived shop page --------------------------------------------------------
const titles = {};
const dates = {};
const search = [];
const englishSearch = [];
const english = { pages: [], untranslated: [] };
const parsedDocs = {};

const writeMdxDoc = (outDir, id, slug, title, body, comment) => {
  const outPath = path.join(outDir, id + '.mdx');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    ['---', `id: ${JSON.stringify(posixpath.basename(id))}`, `title: ${JSON.stringify(title)}`, `slug: ${JSON.stringify(slug)}`, 'hide_title: true', 'custom_edit_url: null', '---', '', `{/* ${comment} */}`, '', body, ''].join('\n'),
  );
};

for (const rel of allHtmlFiles) {
  const isIngame = rel.startsWith('ingame/');
  const id = docIdOf(rel);
  const raw = fs.readFileSync(sourceFileMap.get(rel), 'utf8');
  const doc = parse(raw);
  const nodes = articleOf(doc, isIngame);
  const title = titleOf(doc, rel);
  titles[id] = title;
  parsedDocs[rel] = { doc, nodes, title, isIngame, id };

  if (!isIngame) {
    const mdxBody = nodes.map((n) => jsx(n, rel)).join('').replace(/\n{2,}/g, '\n').trim();
    writeMdxDoc(docsDir, id, '/' + id, title, `<div className="contents shop-pc-doc">\n${mdxBody}\n</div>`, `Ported from archive/shop/${rel} by tools/port.mjs`);

    if (sourcesMap.has(rel)) dates[id] = sourcesMap.get(rel);
    search.push({ id, title, text: nodes.map(textOf).join(' ').replace(/\s+/g, ' ').trim() });

    CTX = { page: id, missing: 0 };
    const enTitle = translateLabel(title, id);
    const enBody = nodes.map((n) => jsx(n, rel)).join('').replace(/\n{2,}/g, '\n').trim();
    const enMissing = CTX.missing;
    CTX = null;
    if (enMissing) {
      english.untranslated.push(id);
    } else {
      english.pages.push(id);
      writeMdxDoc(enDocsDir, id, '/' + id, enTitle, `<div className="contents shop-pc-doc">\n${enBody}\n</div>`, `Translated from archive/shop/${rel} (i18n/en/text)`);
      englishSearch.push({ id, title: enTitle, text: enBody.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() });
    }
  }
  report.pages.push(id);
}

// Landing doc `docs/index.mdx` (mirrors payment/stone/top/index.html)
{
  const stone = parsedDocs['payment/stone/top/index.html'];
  const mdxBody = stone.nodes.map((n) => jsx(n, 'payment/stone/top/index.html')).join('').replace(/\n{2,}/g, '\n').trim();
  writeMdxDoc(docsDir, 'index', '/', 'ショップ＆グッズ', `<div className="contents shop-pc-doc">\n${mdxBody}\n</div>`, 'Landing page mirroring archive/shop/payment/stone/top/index.html');
  if (sourcesMap.has('payment/stone/top/index.html')) dates.index = sourcesMap.get('payment/stone/top/index.html');

  CTX = { page: 'index', missing: 0 };
  const enTitle = translateLabel('ショップ＆グッズ', '_labels');
  const enBody = stone.nodes.map((n) => jsx(n, 'payment/stone/top/index.html')).join('').replace(/\n{2,}/g, '\n').trim();
  const enMissing = CTX.missing;
  CTX = null;
  if (!enMissing) {
    writeMdxDoc(enDocsDir, 'index', '/', enTitle, `<div className="contents shop-pc-doc">\n${enBody}\n</div>`, 'Translated landing page mirroring archive/shop/payment/stone/top/index.html');
    englishSearch.unshift({ id: 'index', title: enTitle, text: enBody.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() });
  }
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
    lotDocs.push({ type: 'doc', id, label, key: id });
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

// All 29 ingame/* pages (standalone chromeless HTML under static/ingame/**)
const ingameDocs = [...allDocIds].filter((id) => id.startsWith('ingame/')).sort().map((id) => ({
  type: 'link',
  label: titles[id],
  href: 'pathname://#',
  autoAddBaseUrl: false,
  customProps: { ingameSubPath: id.slice('ingame/'.length) },
}));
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
  rewriteCssUrls(partsSubset, '/common/css/parts.css', `${ingameAssetBase}img/`, copyIngameImage),
  rewriteCssUrls(shopLayoutRaw, '/shop/css/shop.layout.css', `${ingameAssetBase}img/`, copyIngameImage),
  fs.readFileSync(path.join(root, 'tools', 'ingame.css'), 'utf8'),
].join('\n');
fs.writeFileSync(path.join(ingameDir, 'ingame.css'), ingameCssRaw);

const renderIngamePage = (lang, title, bodyHtml) => `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html lang="${lang}">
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

function renderIngameSet(locale) {
  const isEn = locale === 'en';
  const outRoot = isEn ? ingameEnDir : ingameDir;
  const pageBase = isEn ? ingameEnAssetBase : ingameAssetBase;
  fs.mkdirSync(outRoot, { recursive: true });
  let missingCount = 0;

  const withCtx = (pageId, fn) => {
    CTX = isEn ? { page: pageId, missing: 0 } : null;
    const res = fn();
    if (CTX?.missing) missingCount += CTX.missing;
    CTX = null;
    return res;
  };
  const trStr = (s, pageId = '_labels') => (isEn ? translateLabel(s, pageId) : s);

  // 1. All 29 archived ingame/* pages
  for (const rel of allHtmlFiles.filter((r) => r.startsWith('ingame/'))) {
    const { nodes, title, id } = parsedDocs[rel];
    const subRel = rel.slice('ingame/'.length);
    const out = path.join(outRoot, subRel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const { bodyHtml, pageTitle } = withCtx(id, () => ({
      bodyHtml: nodes.map((n) => htmlIngame(n, rel)).join(''),
      pageTitle: trStr(title, id),
    }));
    fs.writeFileSync(out, renderIngamePage(locale, pageTitle, bodyHtml));
  }

  // 2. Endpoint pages for DDON URL types (2, 4, 5, 8, 9/10/19, 17, category banner)
  {
    const stone = parsedDocs['payment/stone/top/index.html'];
    const { stoneHtml, stoneTitle } = withCtx('ingame__stone_top', () => ({
      stoneHtml: stone.nodes.map((n) => htmlIngame(n, 'payment/stone/top/index.html')).join(''),
      stoneTitle: trStr('ショップ＆グッズ｜黄金石とは'),
    }));
    const stoneBody = `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopIngameBody">${stoneHtml}</div></div></div>`;
    fs.writeFileSync(path.join(outRoot, 'index.html'), renderIngamePage(locale, stoneTitle, stoneBody));

    const c1 = parsedDocs['ingame/course/1/index.html'].doc;
    const notesBox = find(c1, (x) => x.tagName === 'div' && attr(x, 'id') === 'notes');
    const cautionBox = find(c1, (x) => x.tagName === 'div' && attr(x, 'id') === 'caution');
    const { confirmHtml, confirmTitle } = withCtx('ingame/course/1', () => ({
      confirmHtml: `${notesBox ? htmlIngame(notesBox, 'ingame/course/1/index.html') : ''}${cautionBox ? htmlIngame(cautionBox, 'ingame/course/1/index.html') : ''}`,
      confirmTitle: trStr('ご購入前の確認・ご注意'),
    }));
    fs.writeFileSync(path.join(outRoot, 'confirm.html'), renderIngamePage(locale, confirmTitle, `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopAttentionBody">${confirmHtml}</div></div></div>`));

    const lotTop = parsedDocs['ingame/lot/top/index.html'].doc;
    const lotNotes = find(lotTop, (x) => x.tagName === 'div' && attr(x, 'id') === 'notes');
    const lotCaution = find(lotTop, (x) => x.tagName === 'div' && attr(x, 'id') === 'caution');
    const { dialogHtml, dialogTitle } = withCtx('ingame/lot/top', () => ({
      dialogHtml: `${lotNotes ? htmlIngame(lotNotes, 'ingame/lot/top/index.html') : ''}${lotCaution ? htmlIngame(lotCaution, 'ingame/lot/top/index.html') : ''}`,
      dialogTitle: trStr('ご利用上の注意'),
    }));
    fs.writeFileSync(path.join(outRoot, 'dialog.html'), renderIngamePage(locale, dialogTitle, `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopAttentionBody">${dialogHtml}</div></div></div>`));

    const { chargeHtml, chargeTitle } = withCtx('_labels', () => ({
      chargeTitle: trStr('CAPチャージ'),
      chargeHtml: `<h2 class="purpose">${escHtml(trStr('黄金石・CAPチャージ'))}</h2><p class="mb10">${escHtml(trStr('このサーバーでは課金決済は行われません。黄金石や各コースの詳細はショップ一覧からご覧いただけます。'))}</p><p><a href="${pageBase}index.html">${escHtml(trStr('黄金石・利用可能サービス一覧へ'))}</a></p>`,
    }));
    fs.writeFileSync(path.join(outRoot, 'charge.html'), renderIngamePage(locale, chargeTitle, `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopIngameBody">${chargeHtml}</div></div></div>`));

    const { cogHtml, cogTitle } = withCtx('_labels', () => ({
      cogTitle: trStr('オンラインショップ情報'),
      cogHtml: `<h2 class="purpose">${escHtml(trStr('ショップインフォメーション'))}</h2><p class="mb10">${escHtml(trStr('DDON オンラインショップのご案内ページです。'))}</p><p><a href="${pageBase}index.html">${escHtml(trStr('黄金石・利用可能サービス一覧へ'))}</a></p>`,
    }));
    fs.writeFileSync(path.join(outRoot, 'cog.html'), renderIngamePage(locale, cogTitle, `<div id="shopIngame"><div class="_parts_informationArticle"><div class="shopIngameBody">${cogHtml}</div></div></div>`));

    const { bannerTitle } = withCtx('_labels', () => ({ bannerTitle: trStr('カテゴリ') }));
    const courses = [
      [1, 'Adventure Pass', '冒険パスポート'],
      [2, 'Reward Support', '報酬サポート'],
      [3, 'Growth Support', '成長サポート'],
    ];
    const cards = courses.map(([id, en, ja]) => {
      const icon = resolveArchiveAsset(`/shop/img/payment/icon_course${id}.png`, 'index.html');
      copyIngameImage(icon);
      return `<a href="${pageBase}course/${id}/index.html"><img src="${ingameAssetBase}img/${icon.rel}" width="78" height="78" alt=""><br>${isEn ? en : ja}</a>`;
    });
    const bannerBody = `<div class="campaign"><strong>Online Shop</strong>${cards.join('')}</div>`;
    fs.writeFileSync(path.join(outRoot, 'banner.html'), renderIngamePage(locale, bannerTitle, bannerBody));

    const { eventTitle, eventLead } = withCtx('_labels', () => ({
      eventTitle: trStr('イベント情報'),
      eventLead: trStr('レスタニアへようこそ'),
    }));
    const eventBody = `<div class="event"><a href="${pageBase}course/1/index.html"><img src="${ingameAssetBase}img/shop/payment/icon_course1.png" width="80" height="80" alt="">
      <strong>${isEn ? 'Adventure Pass' : '冒険パスポート'}</strong><br>${escHtml(eventLead)}</a></div>`;
    fs.writeFileSync(path.join(outRoot, 'event-banner.html'), renderIngamePage(locale, eventTitle, eventBody));
  }
  return missingCount;
}

renderIngameSet('ja');
// Extract any remaining English segments from ingame/ pages, and write ingame-en/ if complete.
const ingameMissing = renderIngameSet('en');
// Page 48 identifies this March campaign icon. The client fetches it outside the HTML.
const radianceIcon = 'lot_icon_170316_00.jpg';
fs.copyFileSync(path.join(staticImg, 'sp_ingame/campaign/bnr/lotto', radianceIcon),
  path.join(ingameImg, 'shop/payment', radianceIcon));
if (isServerBuild && !ingameMissing) {
  // The download role mounts only ingame/. English pages share its CSS and images.
  fs.cpSync(ingameEnDir, path.join(ingameDir, 'en'), { recursive: true });
}
if (ingameMissing > 0) {
  fs.rmSync(ingameEnDir, { recursive: true, force: true });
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
    '7': { default: 'voice/top/index.html' },
    '8': { default: 'voice/top/index.html' },
  },
  lineups: {},
  fallback: 'index.html',
  confirm_fallback: 'confirm.html',
};
// The PC client opens the same lineup for details and the final notice.
// Keep both views useful even when images or script execution are unavailable.
copyIngameImage(resolveArchiveAsset('/shop/img/payment/icon_course7.png', 'index.html'));
const productDelivery = {
  reset: ['リムストーンでポーン1人のクラフトスキルを1回リセットできます。', 'Reset one pawn’s craft skills once at the Riftstone.'],
  ticket: ['購入後30日以内にリムストーンで1回無料レンタルできます。', 'Hire this craft master once at the Riftstone within 30 days.'],
  voice: ['メインポーン作成時と美容院で使用できます。', 'Select this permanent voice at pawn creation or in the salon.'],
  post: ['アイテムポストに届きます。', 'Collect your purchase from Item Post.'],
  voucher: ['購入後180日以内に利用してください。', 'Activate from GP Status within 180 days.'],
  immediate: ['購入後すぐに発動します。', 'Starts as soon as you confirm the purchase.'],
};
const products = JSON.parse(fs.readFileSync(path.join(root, 'tools/pc-products.json'), 'utf8'));
const escapePanel = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
fs.mkdirSync(path.join(ingameDir, 'products'), { recursive: true });
for (const [id, product] of Object.entries(products)) {
  if (!/^\d+$/.test(id)) throw new Error('Invalid lineup ID');
  const delivery = productDelivery[product.delivery ?? 'post'];
  if (!Array.isArray(delivery)) throw new Error('Invalid delivery method for lineup ' + id);
  const file = 'products/' + id + '.html';
  mapping.lineups[id] = file;
  const panel = `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html lang="ja"><head><meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<title>${escapePanel(product.name)}</title>
<link rel="stylesheet" type="text/css" href="${ingameAssetBase}ingame.css"></head>
<body bgcolor="#191919" text="#d5d4d4" style="margin:0;padding:0">
<div style="width:340px;padding:4px 8px;font-size:14px;line-height:20px">
<div style="color:#edcd87">${product.gp} GP &nbsp; ${escapePanel(product.name)}</div>
${(product.contents ?? [product]).map(item => `<div>${escapePanel(item.jp)} × ${item.count}</div>`).join('\n')}
<div>${escapePanel(delivery[0])}</div>
<div>${escapePanel(delivery[1])}</div>
</div></body></html>\n`;
  fs.writeFileSync(path.join(ingameDir, file), panel);
}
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

// ---- English labels, frame, sidebar JSON, search index, and source TSVs -----------------
const LABELS = new Map();
const LABELS_EN = {};
const labelEn = (ja) => {
  const src = ja.replace(/\s+/g, ' ').trim();
  if (!JA.test(src)) return src;
  LABELS.set(keyOf(src), src);
  const en = translateLabel(ja, '_labels');
  LABELS_EN[src] = en;
  return en;
};
// Include navbar dropdown short labels so ShopDropdown translates cleanly from i18n/en/text.
for (const extra of ['黄金石', 'パスポート', '戦闘', 'その他（Web）']) labelEn(extra);

const sidebarJson = {};
const walkSidebar = (items) => {
  for (const x of items) {
    if (typeof x === 'string') continue;
    const kind = x.type === 'category' ? 'category' : x.type === 'link' ? 'link' : 'doc';
    if (x.label) sidebarJson[`sidebar.shop.${kind}.${x.key || x.label}`] = { message: labelEn(x.label) };
    if (x.items) walkSidebar(x.items);
  }
};
walkSidebar(sidebar);

const framesEn = {};
for (const [id, f] of Object.entries(frames)) {
  framesEn[id] = {
    sectionLabel: labelEn(f.sectionLabel),
    titleClass: f.titleClass,
    crumbs: f.crumbs.map((c) => ({ ...c, label: labelEn(c.label) })),
  };
}

fs.mkdirSync(path.join(i18nDir, 'docusaurus-plugin-content-docs'), { recursive: true });
fs.writeFileSync(path.join(i18nDir, 'docusaurus-plugin-content-docs', 'current.json'), JSON.stringify(sidebarJson, null, 2) + '\n');
const sourceDir = path.join(i18nDir, 'source');
fs.rmSync(sourceDir, { recursive: true, force: true });
fs.mkdirSync(sourceDir, { recursive: true });
const byPage = new Map();
for (const [key, { src, page }] of SEEN) {
  if (!byPage.has(page)) byPage.set(page, []);
  byPage.get(page).push(`${key}\t${src}${EN.has(key) ? '' : '\t(untranslated)'}`);
}
const labelLines = new Map((byPage.get('_labels') || []).map((l) => [l.split('\t')[0], l]));
for (const [key, src] of LABELS) {
  if (!labelLines.has(key)) labelLines.set(key, `${key}\t${src}${EN.has(key) ? '' : '\t(untranslated)'}`);
}
byPage.set('_labels', [...labelLines.values()]);
for (const [page, segLines] of byPage) {
  const safeName = page.replace(/\//g, '__');
  fs.writeFileSync(path.join(sourceDir, safeName + '.tsv'), segLines.join('\n') + '\n');
}
fs.writeFileSync(path.join(sourceDir, '_missing.tsv'), [...new Set(MISSING_BY_PAGE)].join('\n') + '\n');
const unused = [...EN.keys()].filter((k) => !SEEN.has(k));

// ---- write generated JSON files and MISSING.md --------------------------------------------
fs.mkdirSync(path.join(root, 'src', 'data'), { recursive: true });
fs.writeFileSync(path.join(root, 'sidebars.generated.json'), JSON.stringify({ shop: sidebar }, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'src', 'data', 'frame.generated.json'), JSON.stringify(frames, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'src', 'data', 'frame.en.generated.json'), JSON.stringify(framesEn, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'src', 'data', 'labels.en.generated.json'), JSON.stringify(LABELS_EN, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'src', 'data', 'dates.generated.json'), JSON.stringify(dates, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'static', 'search-index.json'), JSON.stringify(search));
fs.writeFileSync(path.join(root, 'static', 'search-index.en.json'), JSON.stringify(englishSearch));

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

console.log(`english: ${english.pages.length} web pages translated, ${english.untranslated.length} left; ingameMissing=${ingameMissing}; ${EN.size} segments translated, ${[...SEEN.keys()].filter((k) => !EN.has(k)).length} untranslated, ${unused.length} unused`);
console.log(`${report.pages.length} shop pages ported (${copiedWeb.size} web images, ${copiedIngame.size} ingame images), ${report.missingImages.size} missing images, ${report.missingPages.size} missing pages, ${report.external.size} external links`);
