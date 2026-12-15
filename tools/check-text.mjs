// Verifies every built Docusaurus shop page carries its archived Japanese text verbatim.
// usage: node tools/check-text.mjs <build dir>
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const archive = path.join(root, 'archive', 'shop');
const build = path.resolve(process.argv[2] || path.join(root, 'build'));

const attr = (n, name) => n.attrs?.find((a) => a.name === name)?.value;
const hasClass = (n, c) => (attr(n, 'class') || '').split(/\s+/).includes(c);
function* walk(n) {
  yield n;
  for (const c of n.childNodes || []) yield* walk(c);
  if (n.content) yield* walk(n.content);
}
const find = (n, pred) => { for (const x of walk(n)) if (pred(x)) return x; return null; };

function text(nodes) {
  let out = '';
  const visit = (n) => {
    if (n.nodeName === '#text') out += n.value;
    if (n.tagName === 'script' || n.tagName === 'style' || n.nodeName === '#comment') return;
    if (n.tagName === 'span' && hasClass(n, 'missing-img')) return;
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
  const built = path.join(build, id + '.html');
  if (!fs.existsSync(built)) { console.error(`check-text: ${id}: no built page at ${built}`); bad++; continue; }
  const want = text(archived(parse(fs.readFileSync(abs, 'utf8')), rel.startsWith('ingame/')));
  const art = find(parse(fs.readFileSync(built, 'utf8')), (x) => x.tagName === 'div' && hasClass(x, 'contents'));
  const got = art ? text([art]) : '';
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
