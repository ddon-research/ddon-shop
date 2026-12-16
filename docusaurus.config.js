// @ts-check
// The DDON Shop & Goods preservation site (members.dd-on.jp/shop/*).
// GitHub Pages serves it at https://ddon-research.github.io/ddon-shop/ ;
// `npm run build:server` emits `build-server/ingame/` for ddon-s2-server (/web/shop/).
import { themes as prismThemes } from 'prism-react-renderer';

const baseUrl = process.env.DDON_SHOP_BASE_URL || '/ddon-shop/';
const english = process.env.DOCUSAURUS_CURRENT_LOCALE === 'en';
const membersHref = 'https://ddon-research.github.io/ddon-members/' + (english ? 'en/' : '');
const manualHref = (baseUrl === '/web/shop/' ? '/web/manual/' : 'https://ddon-research.github.io/ddon-manual/') + (english ? 'en/' : '');
const ingameHref = baseUrl + (english ? 'ingame-en/' : 'ingame/');
const tab = (ja, en) => `<span class="gnavi-tab">${english ? en : ja}</span>`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: english ? "Dragon's Dogma Online Shop & Goods" : 'ドラゴンズドグマ オンライン ショップ＆グッズ',
  tagline: "Dragon's Dogma Online Online Shop & Goods (preserved)",
  favicon: 'favicon.ico',
  url: 'https://ddon-research.github.io',
  baseUrl,
  organizationName: 'ddon-research',
  projectName: 'ddon-shop',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  baseUrlIssueBanner: false,
  onBrokenAnchors: 'warn',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en'],
    localeConfigs: { ja: { label: '日本語', htmlLang: 'ja' }, en: { label: 'English', htmlLang: 'en' } },
  },
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: undefined,
          showLastUpdateTime: false,
          breadcrumbs: false,
        },
        blog: false,
        theme: { customCss: ['./src/css/custom.css', './src/css/shop.generated.css'] },
        sitemap: false,
      }),
    ],
  ],
  headTags: english
    ? []
    : [
        {
          tagName: 'script',
          attributes: { type: 'text/javascript' },
          innerHTML:
            "(function(){try{if(localStorage.getItem('ddon-shop-locale')==='ja')return;var ls=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(var i=0;i<ls.length;i++){if(/^ja\\b/i.test(ls[i]||''))return;}var b=" +
            JSON.stringify(baseUrl) +
            ",p=location.pathname;if(p===b.slice(0,-1))p=b;if(p.indexOf(b)!==0)return;var r=p.slice(b.length);if(r==='en'||r.indexOf('en/')===0||r==='ingame'||r.indexOf('ingame/')===0||r==='ingame-en'||r.indexOf('ingame-en/')===0)return;location.replace(b+'en/'+r+location.search+location.hash);}catch(e){}})();",
        },
      ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
      navbar: {
        items: [
          { type: 'html', position: 'left', value: '<a class="gnavi-tab" href="' + membersHref + '" target="_blank" rel="noopener noreferrer">' + (english ? 'Members Site' : 'メンバーサイト') + '</a>' },
          { type: 'html', position: 'left', value: tab('レスタニアニュース', 'Lestania News') },
          { type: 'html', position: 'left', value: '<a class="gnavi-tab" href="' + manualHref + '" target="_blank" rel="noopener noreferrer">' + (english ? 'Play Manual' : 'プレイマニュアル') + '</a>' },
          { type: 'custom-shopDropdown', to: '/', label: english ? 'Shop & Goods' : 'ショップ＆グッズ', position: 'left', className: 'gnavi-tab gnavi-current', activeBaseRegex: '.*' },
          { type: 'localeDropdown', position: 'right', className: 'gnavi-tab gnavi-simple' },
          { type: 'html', position: 'right', value: '<a class="gnavi-tab gnavi-simple" href="' + ingameHref + '" target="_self">' + (english ? 'In-game' : 'インゲーム版') + '</a>' },
        ],
      },
      prism: { theme: prismThemes.github },
    }),
};

export default config;
