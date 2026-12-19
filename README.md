# ddon-shop

The Shop & Goods section of Dragon's Dogma Online's members site (ドラゴンズドグマ オンライン
ショップ＆グッズ), kept for preservation.

**Live Site:** [Japanese](https://ddon-research.github.io/ddon-shop/) · [English](https://ddon-research.github.io/ddon-shop/en/)

[![ddon-shop Preview](.github/preview.png)](https://ddon-research.github.io/ddon-shop/en/)

## The source: `archive/`

`archive/` holds the archived Shop & Goods pages and assets exactly as captured from the Wayback
Machine (`members.dd-on.jp` up to `2019-12-20`), unchanged:

- `archive/shop/`: 109 archived HTML pages — 80 web pages under `payment/` (`stone/`, `passport/`,
  `course/`, `lot/`, `battle/`, `pawn/`, `characters/`, `voice/`, `item/`, `reset/`, `goods/`,
  `other/`) and 29 NetFront in-game pages under `ingame/`, plus `shop/css/` and `shop/img/`;
- `archive/common/`: the members site's shared stylesheets, frame assets (backdrop, global
  navigation, borders, icons, item background tiles), and `notes.js` notice fragment;
- `archive/search/` and `archive/sp_ingame/`: supporting search and in-game banner images named
  by the stylesheets;
- `archive/SOURCES.tsv`: each archived file's original URL and Wayback Machine capture timestamp.

## Client-recovered assets: `recovered/`

Wayback never captured most weapon/armor lot item icons or three item background tiles.
`tools/extract-client-items.mjs` recovers them from official Dragon's Dogma Online Season 3.4 PC
client archives (`DDON_03040008/nativePC`) using `ddon-client-explorer`, leaving `archive/`
untouched:

- `recovered/shop/img/payment/`: 227 weapon, armor, and service-voucher icons extracted from
  `rom/ui/00_common/Item/ii*.arc` (`base.arc` `itemlist.ipa` + `ui/gui_cmn.arc` `item_name.gmd`);
- `recovered/common/img/item/bg/{83,84,85}.png`: three 64×64 item rarity background tiles
  composited from `archive/common/img/item/bg/{80,82}.png` and `ui/gui_cmn.arc`
  (`icon_item_ID.tex`);
- `recovered/SOURCES.md`: exact archive and texture provenance for every recovered asset.

`tools/port.mjs` reads `archive/` first and falls back to `recovered/`.

The PC confirmation cards in `tools/pc-products.json` are local
reconstructions for the Season 2 server. They use the sale lineup ID,
which can differ from the display ID in the purchase request.
Lineups 1 and 2 belong to courses. The two local consumables use
10001 and 10002. Each card names the delivery method. Course vouchers
are activated from GP Status, immediate bundles start on confirmation
and item purchases go to Item Post. A set lists each component and quantity
on the same card. Its GP price covers the entire order. White Wings sets
218–222 contain grade-four cosmetics. Craft Skill Reset (127) credits a
single use at the Riftstone. Lineup 1476 starts two hours of Enemy EXP ×5
on confirmation, following the August 2017 sale. Regenerate all 74
cards with the sibling ddon-data-s2 catalogue adapter before rebuilding.
The twelve paid pawn voices in
category 7 unlock once per Arisen for pawn creation and salon edits.
Each voice is specific to one palette. Category 3 sells 720-hour tickets
for one hire of Arms, Qualio or Many at a riftstone. The 1 GP temporary
assistants are selected during crafting and use a separate price list.
Keep prices and IDs in sync with
`ddon-s2-server/data/entry.toml`. Run `npm run build:server` for the
local `/web/shop/` path and `npm run port` to restore the public paths
in the checked-in pages.

## The port: a Docusaurus site

Everything outside `archive/` and `recovered/` is the port, generated from `archive/` by
`tools/port.mjs`:

- `docs/`: one MDX page per `payment/*` page (80) plus `index.mdx` mirroring `payment/stone/top`,
  with archived inline `notes.js` notices and `setIotList`/`setArmorList` lot tables expanded
  (`tools/lot-script.mjs`);
- `sidebars.generated.json`: the original left menu, Goods and Treasure's Lot history sections,
  and links to the 29 standalone in-game pages under `インゲーム詳細ページ`;
- `static/img/`: local images referenced by the web pages and `shop.generated.css`;
- `src/css/shop.generated.css` and `src/css/custom.css`: the original members site frame, 2-level
  shop navigation dropdown (`src/theme/NavbarItem/ShopDropdown.js`), breadcrumb bar, item status
  tables, rank badges, and tab buttons;
- `src/theme/DocItem/Layout/`: panel framing, PREV/NEXT pager, Wayback capture links
  (`src/data/dates.generated.json`), Mandragora scroll-to-top button (`PageTopButton`), and
  interactive `#lotTab` (`▼取得時` / `▼最終強化時`) stat toggling;
- `static/search-index.json` and `src/components/SearchBox.js`: left-menu keyword search over
  ported web pages;
- `static/ingame/`: standalone chromeless NetFront 3.5 HTML 4.01 copies of all 29 `ingame/*`
  detail pages plus endpoint pages for the game client (`index.html`, `confirm.html`, `dialog.html`,
  `charge.html`, `cog.html`, `banner.html`, `event-banner.html`, `mapping.json`), linked from
  `"インゲーム版"` and `"インゲーム詳細ページ"` with missing images omitted cleanly;
- `MISSING.md`: promotional banners, lot thumbnails, divider GIFs, and external `/info/detail/*`
  pages that Wayback never captured.

```sh
npm ci
npm run extract:items # optional: regenerate recovered/ from Season 3.4 PC client + ddon-client-explorer
npm run port          # archive/ (+ recovered/) -> docs/, static/img, static/ingame, MISSING.md
npm run build         # build/ for GitHub Pages, then check-external and check-text
npm run build:server  # build-server/ with baseUrl /web/shop/ for ddon-s2-server
npm run start         # local preview
```

`npm run build` fails if the built site makes any external request outside itself
(`tools/check-external.mjs`) or if any of the 109 ported pages diverges from its archived
Japanese text (`tools/check-text.mjs`).

## Related Archives & Sites

| Section | Original Domain | Repository | Live Site |
| :--- | :--- | :--- | :--- |
| **Official Site & Starting Guide** | `www.dd-on.jp/` | [`ddon-research/ddon-starting`](https://github.com/ddon-research/ddon-starting) | [JP](https://ddon-research.github.io/ddon-starting/) · [EN](https://ddon-research.github.io/ddon-starting/en/) |
| **Official Members Site** | `members.dd-on.jp/` | [`ddon-research/ddon-members`](https://github.com/ddon-research/ddon-members) | [JP](https://ddon-research.github.io/ddon-members/) · [EN](https://ddon-research.github.io/ddon-members/en/) |
| **Lestania News** | `members.dd-on.jp/lestanianews/` | [`ddon-research/ddon-news`](https://github.com/ddon-research/ddon-news) | [JP](https://ddon-research.github.io/ddon-news/) · [EN](https://ddon-research.github.io/ddon-news/en/) |
| **Play Manual** | `members.dd-on.jp/manual/` | [`ddon-research/ddon-manual`](https://github.com/ddon-research/ddon-manual) | [JP](https://ddon-research.github.io/ddon-manual/) · [EN](https://ddon-research.github.io/ddon-manual/en/) |
| **Shop & Goods** | `members.dd-on.jp/shop/` *(this repo)* | [`ddon-research/ddon-shop`](https://github.com/ddon-research/ddon-shop) | [JP](https://ddon-research.github.io/ddon-shop/) · [EN](https://ddon-research.github.io/ddon-shop/en/) |
| **Certified Net Cafe** | `netcafe.dd-on.jp/` | [`ddon-research/ddon-netcafe`](https://github.com/ddon-research/ddon-netcafe) | [JP](https://ddon-research.github.io/ddon-netcafe/) · [EN](https://ddon-research.github.io/ddon-netcafe/en/) |

## Deploy

GitHub Pages serves the site at <https://ddon-research.github.io/ddon-shop/> (`baseUrl`
`/ddon-shop/`). [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and verifies
`build/` (`npm run build`) and deploys it via GitHub Actions on every push to `main` or manual
workflow dispatch.

## The game server

`ddon-s2-server`'s `[web] shop` serves `build-server/ingame/` under `/web/shop/` (mapping
client shop URL types via `mapping.json` and linking manual references to `/web/manual/nojs/`).

Run `npm run build:server` and use the following values in the existing sections
of the server's active `data/entry.toml`. Copy `build-server/ingame/banner.html`
to that data directory's `web/banner.html` after building. Its images and CSS
load from the mounted shop. The example uses an unused local URL ID of 100.

```toml
[web]
shop = "D:/ddon-shop/build-server/ingame"

[web.pages]
100 = "banner.html"

[online_shop.display_types.1]
name = "Online Shop"
in_game_url_id = 100
```

Restart and log in again. The category opens a 134 × 520 strip. Selecting
Buy Golden Gemstones opens the 480 × 500 overview (type 2). The game menu
uses the separate horizontal `event-banner.html` (type 17). Both banners are
local designs using recovered course art. The native item list depends on
server data. These pages do not populate it or perform purchases.

The server build includes English pages under `/web/shop/en/`. Run
`npm run port` after a server build to return the tracked static copies to
their public site URLs. This leaves `build-server` intact.

## Licence

The shop pages, text, and game textures are Capcom's (© CAPCOM CO., LTD.), kept here for
preservation. The site's own code (everything outside `archive/` and `recovered/`, and the port's
components and scripts) is MIT ([`LICENSE`](LICENSE)).
