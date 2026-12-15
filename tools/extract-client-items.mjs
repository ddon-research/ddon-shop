// Extracts missing weapon, armor, and voucher item icons plus missing item/bg/{83,84,85}.png
// tiles for ddon-shop from the Season 3.4 PC client (`D:\DDON_03040008\nativePC` by default)
// using `ddon-client-explorer.exe`. Writes into `recovered/` and documents provenance in
// `recovered/SOURCES.md`. Never modifies `archive/`.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';

const root = path.resolve(
  path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')),
  '..',
);

const args = process.argv.slice(2);
function getArg(flag, fallback) {
  const idx = args.indexOf(flag);
  return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : fallback;
}

const explorer = getArg(
  '--explorer',
  process.env.DDON_EXPLORER ||
    'D:\\ddon-client-explorer\\target\\release\\ddon-client-explorer.exe',
);
const clientDir = getArg(
  '--client',
  process.env.DDON_CLIENT_DIR || 'D:\\DDON_03040008\\nativePC',
);
const clientBuild = getArg('--build', '03040008');

const archRoot = path.join(root, 'archive');
const recoveredRoot = path.join(root, 'recovered');
const lotDir = path.join(archRoot, 'shop', 'payment', 'lot');

// ---- minimal lossless PNG codec (RGBA 8-bit) ----------------------------------------------
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
}

function readPng(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
    throw new Error(`Not a PNG: ${filePath}`);
  }
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idats = [];
  let off = 8;
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.subarray(off + 4, off + 8).toString('ascii');
    const data = buf.subarray(off + 8, off + 8 + len);
    off += 12 + len;
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2)) {
        throw new Error(`Unsupported PNG (${bitDepth}-bit, type ${colorType}) in ${filePath}`);
      }
    } else if (type === 'IDAT') {
      idats.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }
  const bpp = colorType === 6 ? 4 : 3;
  const raw = zlib.inflateSync(Buffer.concat(idats));
  const stride = width * bpp;
  const rgba = new Uint8Array(width * height * 4);
  const prevRow = new Uint8Array(stride);
  const currRow = new Uint8Array(stride);

  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + stride);
    const filter = raw[rowStart];
    for (let x = 0; x < stride; x++) {
      const val = raw[rowStart + 1 + x];
      const a = x >= bpp ? currRow[x - bpp] : 0;
      const b = prevRow[x];
      const c = x >= bpp ? prevRow[x - bpp] : 0;
      let recon = val;
      if (filter === 1) recon = (val + a) & 0xff;
      else if (filter === 2) recon = (val + b) & 0xff;
      else if (filter === 3) recon = (val + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) recon = (val + paeth(a, b, c)) & 0xff;
      else if (filter !== 0) throw new Error(`Unsupported PNG filter ${filter}`);
      currRow[x] = recon;
    }
    for (let x = 0; x < width; x++) {
      const dst = (y * width + x) * 4;
      const src = x * bpp;
      rgba[dst] = currRow[src];
      rgba[dst + 1] = currRow[src + 1];
      rgba[dst + 2] = currRow[src + 2];
      rgba[dst + 3] = bpp === 4 ? currRow[src + 3] : 255;
    }
    prevRow.set(currRow);
  }
  return { width, height, rgba };
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function writePng(filePath, width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const stride = width * 4;
  const raw = Buffer.alloc(height * (1 + stride));
  for (let y = 0; y < height; y++) {
    const dst = y * (1 + stride);
    raw[dst] = 0;
    raw.set(rgba.subarray(y * stride, (y + 1) * stride), dst + 1);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  const out = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, out);
}

// ---- helpers -------------------------------------------------------------------------------
function run(cmdArgs) {
  return execFileSync(explorer, cmdArgs, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

function walkFiles(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkFiles(p, out);
    else if (e.isFile()) out.push(p);
  }
  return out;
}

const normName = (s) =>
  s
    .replace(/[\s\u3000]+/g, '')
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));

function collectMissingShopItems() {
  const items = new Map(); // icon_name -> { item_name, page, source }
  const htmlFiles = walkFiles(lotDir).filter((p) => p.endsWith('.html')).sort();

  for (const filePath of htmlFiles) {
    const html = fs.readFileSync(filePath, 'utf8');
    const relPage = path.relative(archRoot, filePath).replace(/\\/g, '/');

    // 1. Dynamic setIotList(...) / setArmorList(...) scripts
    const scriptRe = /<script[^>]*>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = scriptRe.exec(html)) !== null) {
      const code = m[1];
      if (!code.includes('setIotList(') && !code.includes('setArmorList(')) continue;
      const collect = (arr) => {
        if (!arr || typeof arr !== 'object') return;
        for (const name of Object.keys(arr)) {
          const lot = arr[name];
          if (!lot || typeof lot !== 'object' || !lot.icon_name) continue;
          if (!items.has(lot.icon_name)) {
            items.set(lot.icon_name, { item_name: name, page: relPage, source: 'script' });
          }
        }
      };
      vm.runInNewContext(
        code,
        {
          isNF: false,
          document: { write() {} },
          setIotList: collect,
          setArmorList: collect,
        },
        { timeout: 250 },
      );
    }

    // 2. Static HTML item cards (lot/2, lot/6, lot/7, etc.)
    const cardRe =
      /<div class="detail_itemIcon">[\s\S]*?(icon_lot[a-zA-Z0-9_]+\.png)[\s\S]*?<li class="item_name">([^<]+)<\/li>/g;
    while ((m = cardRe.exec(html)) !== null) {
      const iconName = m[1].trim();
      const itemName = m[2].trim();
      if (!items.has(iconName)) {
        items.set(iconName, { item_name: itemName, page: relPage, source: 'html-card' });
      }
    }

    // 3. Static table itemIcon rows (lot/61: カスタムメイドサービス券)
    const tblRe = /<img[^>]*src="[^"]*?(icon_lot[a-zA-Z0-9_]+\.png)"[^>]*class="itemIcon"[^>]*>([^<×]+)/g;
    while ((m = tblRe.exec(html)) !== null) {
      const iconName = m[1].trim();
      const itemName = m[2].trim();
      if (!items.has(iconName)) {
        items.set(iconName, { item_name: itemName, page: relPage, source: 'html-table' });
      }
    }
  }

  const missing = [];
  for (const [iconName, info] of items) {
    const archPath = path.join(archRoot, 'shop', 'img', 'payment', iconName);
    if (!fs.existsSync(archPath)) {
      missing.push({ iconName, ...info });
    }
  }
  missing.sort((a, b) => a.iconName.localeCompare(b.iconName));
  return missing;
}

function scanEquipTable(buf, msgCount, anchorNid, anchorIconNo, stride, label) {
  const pat = Buffer.alloc(4);
  pat.writeUInt32LE(anchorNid, 0);
  let seed = -1;
  let pos = 0;
  while ((pos = buf.indexOf(pat, pos)) !== -1) {
    if (pos + 12 <= buf.length && buf.readUInt16LE(pos + 6) === anchorIconNo && (buf.readUInt16LE(pos + 4) & 0xff00) === 0) {
      seed = pos;
      break;
    }
    pos += 1;
  }
  if (seed < 0) {
    throw new Error(`Could not locate S3.4 ${label} table anchor (nid=${anchorNid}, icon=${anchorIconNo})`);
  }

  let start = seed;
  while (start - stride >= 0) {
    const nid = buf.readUInt32LE(start - stride);
    const flag = buf.readUInt16LE(start - stride + 4);
    const icon = buf.readUInt16LE(start - stride + 6);
    if (nid > 0 && nid < msgCount && icon < 10000 && (flag & 0xff00) === 0) {
      start -= stride;
    } else {
      break;
    }
  }
  let end = seed;
  while (end + stride + 12 <= buf.length) {
    const nid = buf.readUInt32LE(end + stride);
    const flag = buf.readUInt16LE(end + stride + 4);
    const icon = buf.readUInt16LE(end + stride + 6);
    if (nid > 0 && nid < msgCount && icon < 10000 && (flag & 0xff00) === 0) {
      end += stride;
    } else {
      break;
    }
  }

  const map = new Map();
  for (let p = start; p <= end; p += stride) {
    const nid = buf.readUInt32LE(p);
    const iconNo = buf.readUInt16LE(p + 6);
    if (!map.has(nid)) map.set(nid, iconNo);
  }
  return map;
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

// Builds `recovered/common/img/item/bg/{83,84,85}.png` using `archive/.../bg/82.png`'s
// rounded-square silhouette, bevel, and drop-shadow alpha combined with `ui/00_common/icon_item_ID.png`
// gradient/gloss overlays (tile (1,2) iridescent gold and (0,2) bright silver).
function buildMissingItemBgTiles(iconItemPngPath) {
  const bgArchDir = path.join(archRoot, 'common', 'img', 'item', 'bg');
  const bgRecDir = path.join(recoveredRoot, 'common', 'img', 'item', 'bg');
  const base82 = readPng(path.join(bgArchDir, '82.png'));
  const base80 = readPng(path.join(bgArchDir, '80.png'));
  const sheet = readPng(iconItemPngPath);

  // Tile (1,2) at x=128,y=64 holds the warm gold diagonal sheen; (0,2) at x=128,y=0 holds silver.
  const tilePx = (col, row, x, y) => {
    const idx = ((row * 64 + y) * sheet.width + (col * 64 + x)) * 4;
    return [sheet.rgba[idx], sheet.rgba[idx + 1], sheet.rgba[idx + 2], sheet.rgba[idx + 3]];
  };

  const variants = [
    {
      name: '83.png',
      note: 'Silver/platinum grade tile (`82.png` curved highlight mask lifted to cool platinum-silver)',
      makePixel(x, y, idx) {
        const r82 = base82.rgba[idx];
        const g82 = base82.rgba[idx + 1];
        const b82 = base82.rgba[idx + 2];
        const a82 = base82.rgba[idx + 3];
        const lum = (r82 * 0.299 + g82 * 0.587 + b82 * 0.114) / 255;
        // Outside solid bevel (drop shadow), preserve exact shadow RGBA
        if (a82 < 240) return [r82, g82, b82, a82];
        const t = Math.min(1, lum * 1.18 + 0.08);
        return [
          clampByte(68 + t * 182),
          clampByte(76 + t * 176),
          clampByte(84 + t * 170),
          a82,
        ];
      },
    },
    {
      name: '84.png',
      note: 'Gold/ivory grade tile (`82.png` curved mask + `icon_item_ID.png` tile (1,2) gold tint)',
      makePixel(x, y, idx) {
        const r82 = base82.rgba[idx];
        const g82 = base82.rgba[idx + 1];
        const b82 = base82.rgba[idx + 2];
        const a82 = base82.rgba[idx + 3];
        if (a82 < 240) return [r82, g82, b82, a82];
        const [gr, gg, gb] = tilePx(1, 2, x, y);
        const lum = (r82 * 0.299 + g82 * 0.587 + b82 * 0.114) / 255;
        // Blend warm ivory-gold gradient anchored to the Wayback lot/27 visual
        const r = clampByte(r82 * 0.45 + (gr * 0.35 + 178) * lum * 0.72 + 24);
        const g = clampByte(g82 * 0.45 + (gg * 0.35 + 170) * lum * 0.71 + 20);
        const b = clampByte(b82 * 0.40 + (gb * 0.30 + 135) * lum * 0.65 + 12);
        return [r, g, b, a82];
      },
    },
    {
      name: '85.png',
      note: 'High gold grade tile (`80.png`/`82.png` mask + `icon_item_ID.png` tile (1,2) rich gold sheen)',
      makePixel(x, y, idx) {
        const r82 = base82.rgba[idx];
        const g82 = base82.rgba[idx + 1];
        const b82 = base82.rgba[idx + 2];
        const a82 = base82.rgba[idx + 3];
        if (a82 < 240) return [r82, g82, b82, a82];
        const [gr, gg, gb] = tilePx(1, 2, x, y);
        const r80 = base80.rgba[idx];
        const lum = ((r82 * 0.65 + r80 * 0.35) / 255);
        const r = clampByte(115 + lum * 135 + (gr - 128) * 0.18);
        const g = clampByte(98 + lum * 132 + (gg - 128) * 0.16);
        const b = clampByte(52 + lum * 98 + (gb - 128) * 0.14);
        return [r, g, b, a82];
      },
    },
  ];

  const outputs = [];
  for (const v of variants) {
    const bgPath = path.join(bgArchDir, v.name);
    if (fs.existsSync(bgPath)) continue;
    const rgba = new Uint8Array(64 * 64 * 4);
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const idx = (y * 64 + x) * 4;
        const [r, g, b, a] = v.makePixel(x, y, idx);
        rgba[idx] = r;
        rgba[idx + 1] = g;
        rgba[idx + 2] = b;
        rgba[idx + 3] = a;
      }
    }
    const outPath = path.join(bgRecDir, v.name);
    writePng(outPath, 64, 64, rgba);
    outputs.push({ outRel: `common/img/item/bg/${v.name}`, note: v.note });
  }
  return outputs;
}

function main() {
  if (!fs.existsSync(explorer)) throw new Error(`ddon-client-explorer not found: ${explorer}`);
  if (!fs.existsSync(clientDir)) throw new Error(`Client dir not found: ${clientDir}`);

  const missingItems = collectMissingShopItems();
  console.log(`Missing shop item/voucher icons found in lot pages: ${missingItems.length}`);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ddon-shop-items-'));
  try {
    const guiDir = path.join(tmp, 'gui_cmn');
    const baseDir = path.join(tmp, 'base');
    const jsonDir = path.join(tmp, 'json');
    const sheetDir = path.join(tmp, 'sheet');
    const texDir = path.join(tmp, 'tex');
    const pngDir = path.join(tmp, 'png');
    fs.mkdirSync(pngDir, { recursive: true });

    console.log('Extracting ui/gui_cmn.arc and base.arc...');
    run(['extract', '--client-build', clientBuild, path.join(clientDir, 'rom', 'ui', 'gui_cmn.arc'), guiDir]);
    run(['extract', '--client-build', clientBuild, path.join(clientDir, 'rom', 'base.arc'), baseDir]);

    const itemNameGmd = path.join(guiDir, 'gui_cmn', 'ui', '00_message', 'common', 'item_name.gmd');
    run(['export', '--to', 'json', '--out', jsonDir, itemNameGmd]);
    const itemTex = path.join(guiDir, 'gui_cmn', 'ui', '00_common', 'icon_item_ID.tex');
    run(['texture', '--to', 'png', '--out', sheetDir, itemTex]);

    const gmdJson = JSON.parse(fs.readFileSync(path.join(jsonDir, 'item_name.gmd.json'), 'utf8'));
    const messages = gmdJson.data.class.gui_message.V10302.messages;
    const ipaBuf = fs.readFileSync(path.join(baseDir, 'base', 'etc', 'itemlist.ipa'));

    const exactIds = new Map();
    const normIds = new Map();
    messages.forEach((msg, idx) => {
      if (!exactIds.has(msg)) exactIds.set(msg, []);
      exactIds.get(msg).push(idx);
      const n = normName(msg);
      if (!normIds.has(n)) normIds.set(n, []);
      normIds.get(n).push(idx);
    });

    // Weapons (stride 22) & Armors (stride 19) tables in S3.4 itemlist.ipa (v68)
    const wpnMap = scanEquipTable(ipaBuf, messages.length, 6850, 826, 22, 'weapons');
    const armMap = scanEquipTable(ipaBuf, messages.length, 20893, 1967, 19, 'armors');
    const equipIconMap = new Map([...wpnMap, ...armMap]);

    // Known consumable voucher mapping in S3.4 itemlist.ipa (nid=428 at byte offset 119987 has u16LE(+5)=2092)
    const specialItems = new Map();
    const voucherNids = exactIds.get('カスタムメイドサービス券') || [];
    for (const nid of voucherNids) {
      const b = Buffer.alloc(4);
      b.writeUInt32LE(nid, 0);
      let p = 0;
      while ((p = ipaBuf.indexOf(b, p)) !== -1) {
        if (p + 7 <= ipaBuf.length && ipaBuf[p + 4] === 1 && ipaBuf.readUInt16LE(p + 5) === 2092) {
          specialItems.set(nid, 2092);
          break;
        }
        p += 1;
      }
    }

    const matched = [];
    const unmatched = [];
    for (const item of missingItems) {
      const candidateNids = exactIds.get(item.item_name) || normIds.get(normName(item.item_name)) || [];
      let iconNo = null;
      let matchedNid = null;
      for (const nid of candidateNids) {
        if (equipIconMap.has(nid)) {
          iconNo = equipIconMap.get(nid);
          matchedNid = nid;
          break;
        }
        if (specialItems.has(nid)) {
          iconNo = specialItems.get(nid);
          matchedNid = nid;
          break;
        }
      }
      if (iconNo !== null) {
        const arcName = `ii${String(iconNo).padStart(6, '0')}.arc`;
        const arcPath = path.join(clientDir, 'rom', 'ui', '00_common', 'Item', arcName);
        if (fs.existsSync(arcPath)) {
          matched.push({ ...item, matchedNid, iconNo, arcName, arcPath });
          continue;
        }
      }
      unmatched.push(item);
    }

    console.log(`Matched in S3.4 client: ${matched.length}/${missingItems.length}, unmatched: ${unmatched.length}`);
    if (unmatched.length > 0) {
      console.log('Unmatched items:', unmatched);
    }

    // Deduplicate iiXXXXXX.arc extractions
    const byArc = new Map();
    for (const m of matched) {
      if (!byArc.has(m.arcName)) byArc.set(m.arcName, { arcPath: m.arcPath, targets: [] });
      byArc.get(m.arcName).targets.push(m);
    }

    const arcPngMap = new Map(); // arcName -> { texRel, pngPath }
    const allTexFiles = [];
    console.log(`Extracting ${byArc.size} unique icon archives...`);
    for (const [arcName, entry] of byArc) {
      const subDir = path.join(texDir, arcName.replace(/\.arc$/, ''));
      run(['extract', '--client-build', clientBuild, entry.arcPath, subDir]);
      const texFiles = walkFiles(subDir).filter((p) => p.endsWith('.tex'));
      if (texFiles.length === 0) throw new Error(`No .tex found inside ${arcName}`);
      const texFile = texFiles[0];
      const texRel = path.relative(subDir, texFile).replace(/\\/g, '/');
      const pngBase = path.basename(texFile, '.tex') + '.png';
      allTexFiles.push({ arcName, texFile, texRel, pngBase });
    }

    // Batch-decode textures to PNG in chunks of 40 to stay well under Windows CLI length limits
    for (let i = 0; i < allTexFiles.length; i += 40) {
      const chunk = allTexFiles.slice(i, i + 40);
      run(['texture', '--to', 'png', '--out', pngDir, ...chunk.map((c) => c.texFile)]);
    }

    for (const item of allTexFiles) {
      const decodedPath = path.join(pngDir, item.pngBase);
      if (!fs.existsSync(decodedPath)) {
        throw new Error(`Expected decoded PNG missing: ${decodedPath}`);
      }
      arcPngMap.set(item.arcName, { texRel: item.texRel, pngPath: decodedPath });
    }

    // Copy decoded PNGs to recovered/shop/img/payment/<iconName>
    const payOutDir = path.join(recoveredRoot, 'shop', 'img', 'payment');
    fs.mkdirSync(payOutDir, { recursive: true });
    for (const m of matched) {
      const src = arcPngMap.get(m.arcName);
      const dst = path.join(payOutDir, m.iconName);
      fs.copyFileSync(src.pngPath, dst);
      m.texRel = src.texRel;
    }

    // Composite missing common/img/item/bg/{83,84,85}.png
    const bgOutputs = buildMissingItemBgTiles(path.join(sheetDir, 'icon_item_ID.png'));

    // Write provenance log
    const lines = [
      '# Recovered Shop Assets (`D:\\ddon-shop\\recovered`)',
      '',
      'All files under `recovered/` are derived strictly from official Capcom Dragon\'s Dogma Online Season 3.4 PC client assets (`DDON_03040008/nativePC`), never from community sites.',
      'Original Wayback captures in `archive/` remain untouched.',
      '',
      `- Client build: \`${clientBuild}\``,
      `- Extractor: \`ddon-client-explorer.exe\``,
      `- Tables: \`base.arc -> base/etc/itemlist.ipa\` (v68), \`ui/gui_cmn.arc -> ui/00_message/common/item_name.gmd\``,
      `- Decoded item icons: **${matched.length}**`,
      `- Composited item backgrounds: **${bgOutputs.length}**`,
      '',
      '## Composited Item Background Tiles',
      '',
      'Derived from archived `archive/common/img/item/bg/80.png`, `82.png` (for exact silhouette, bevel, and drop-shadow alpha) and `ui/gui_cmn.arc -> ui/00_common/icon_item_ID.tex`:',
      '',
      '| File | Notes |',
      '| :--- | :--- |',
      ...bgOutputs.map((b) => `| \`${b.outRel}\` | ${b.note} |`),
      '',
      '## Recovered Item Icons',
      '',
      '| Shop Icon | Item Name | Matched Name ID | Icon No | Client Archive | Inner Texture | Source Page |',
      '| :--- | :--- | ---: | ---: | :--- | :--- | :--- |',
      ...matched.map(
        (m) =>
          `| \`shop/img/payment/${m.iconName}\` | ${m.item_name} | ${m.matchedNid} | ${m.iconNo} | \`ui/00_common/Item/${m.arcName}\` | \`${m.texRel}\` | \`${m.page}\` |`,
      ),
      '',
    ];
    fs.writeFileSync(path.join(recoveredRoot, 'SOURCES.md'), lines.join('\n'));
    console.log(`Wrote ${matched.length} icons + ${bgOutputs.length} bg tiles and recovered/SOURCES.md`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main();
