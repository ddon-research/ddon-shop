// Verifies every built Docusaurus shop page carries its archived Japanese text verbatim.
// usage: node tools/check-text.mjs <build dir>
import fs from 'node:fs';
import path from 'node:path';
import { parse, parseFragment } from 'parse5';
import { expandLotScript } from './lot-script.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const archive = path.join(root, 'archive', 'shop');
const notesJsPath = path.join(root, 'archive', 'common', 'js', 'notes.js');
const notesHtml = fs.existsSync(notesJsPath)
  ? [...fs.readFileSync(notesJsPath, 'utf8').matchAll(/elm\s*\+=\s*'([^']*)'/g)].map((m) => m[1]).join('\n')
  : '';
const notesFragment = notesHtml ? parseFragment(notesHtml) : null;
const build = path.resolve(process.argv[2] || path.join(root, 'build'));

const attr = (n, name) => n.attrs?.find((a) => a.name === name)?.value;
const hasClass = (n, c) => (attr(n, 'class') || '').split(/\s+/).includes(c);
function* walk(n) {
  yield n;
  for (const c of n.childNodes || []) yield* walk(c);
  if (n.content) yield* walk(n.content);
}
const find = (n, pred) => { for (const x of walk(n)) if (pred(x)) return x; return null; };

const textOf = (n) => [...walk(n)].filter((x) => x.nodeName === '#text').map((x) => x.value).join('');

function text(nodes) {
  let out = '';
  const visit = (n) => {
    if (n.nodeName === '#text') out += n.value;
    if (n.tagName === 'script') {
      const s = (attr(n, 'src') || '').split('?')[0];
      if (s.endsWith('/notes.js') && notesFragment) {
        for (const c of notesFragment.childNodes || []) visit(c);
      } else if (!attr(n, 'src')) {
        const lotHtml = expandLotScript(textOf(n));
        if (lotHtml) {
          for (const c of parseFragment(lotHtml).childNodes || []) visit(c);
        }
      }
      return;
    }
    if (n.tagName === 'style' || n.nodeName === '#comment') return;
    if (n.tagName === 'span' && hasClass(n, 'missing-img')) return;
    if (n.tagName === 'div' && hasClass(n, 'youtube-movie-placeholder')) return;
    for (const c of n.childNodes || []) visit(c);
  };
  nodes.forEach(visit);
  return out.replace(/\s+/g, '');
}

function archived(doc, isIngame) {
  if (isIngame) {
    const el = find(doc, (x) => x.tagName === 'div' && attr(x, 'id') === 'shopIngame')
      || find(doc, (x) => x.tagName === 'div' && hasClass(x, 'shopIngameBody'));
    return el ? [el] : [];
  }
  const pc = find(doc, (x) => x.tagName === 'div' && attr(x, 'id') === 'shopPcBody')
    || find(doc, (x) => x.tagName === 'div' && hasClass(x, '_parts_informationArticle'));
  return pc ? [pc] : [];
}

function walkHtml(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(p));
    else if (e.isFile() && e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

let bad = 0;
let pages = 0;
for (const abs of walkHtml(archive).sort()) {
  const rel = path.relative(archive, abs).replace(/\\/g, '/');
  const id = rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
  const isIngame = rel.startsWith('ingame/');
  const built = isIngame ? path.join(build, id, 'index.html') : path.join(build, id + '.html');
  if (!fs.existsSync(built)) { console.error(`check-text: ${id}: no built page at ${built}`); bad++; continue; }
  const want = text(archived(parse(fs.readFileSync(abs, 'utf8')), isIngame));
  const builtDoc = parse(fs.readFileSync(built, 'utf8'));
  const target = isIngame
    ? archived(builtDoc, true)
    : (() => {
        const art = find(builtDoc, (x) => x.tagName === 'div' && hasClass(x, 'contents'));
        return art ? [art] : [];
      })();
  const got = target.length ? text(target) : '';
  pages++;
  if (want !== got) {
    let i = 0;
    while (i < want.length && want[i] === got[i]) i++;
    console.error(`check-text: ${id}: text differs at ${i}: archive …${want.slice(i, i + 40)}… built …${got.slice(i, i + 40)}…`);
    bad++;
  }
}
if (bad) process.exit(1);
console.log(`check-text: ok (${pages} pages carry their archived text)`);
