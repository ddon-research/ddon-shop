// @ts-check
// The DDON Shop & Goods preservation site (members.dd-on.jp/shop/*).
// GitHub Pages serves it at https://ddon-research.github.io/ddon-shop/ ;
// `npm run build:server` emits `build-server/ingame/` for ddon-s2-server (/web/shop/).
import { themes as prismThemes } from 'prism-react-renderer';

const baseUrl = process.env.DDON_SHOP_BASE_URL || '/ddon-shop/';
const english = process.env.DOCUSAURUS_CURRENT_LOCALE === 'en';
const membersHref = 'https://ddon-research.github.io/ddon-members/' + (english ? 'en/' : '');
const newsHref = 'https://ddon-research.github.io/ddon-news/' + (english ? 'en/' : '');
const manualHref = (baseUrl === '/web/shop/' ? '/web/manual/' : 'https://ddon-research.github.io/ddon-manual/') + (english ? 'en/' : '');
const startingHref = 'https://ddon-research.github.io/ddon-starting/' + (english ? 'en/' : '');
const mediaHref = 'https://ddon-research.github.io/ddon-media/?lang=' + (english ? 'en' : 'ja');
const ingameHref = baseUrl + (english ? 'ingame-en/' : 'ingame/');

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
            "(function(){try{var p=localStorage.getItem('ddon-locale');if(p==='ja')return;if(p!=='en'){var l=(navigator.languages&&navigator.languages[0])||navigator.language||'';if(/^ja\\b/i.test(l))return;}var b=" +
            JSON.stringify(baseUrl) +
            ",q=location.pathname;if(q===b.slice(0,-1))q=b;if(q.indexOf(b)!==0)return;var r=q.slice(b.length);if(r==='en'||r.indexOf('en/')===0||r==='ingame'||r.indexOf('ingame/')===0||r==='ingame-en'||r.indexOf('ingame-en/')===0)return;location.replace(b+'en/'+r+location.search+location.hash);}catch(e){}})();",
        },
      ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
      navbar: {
        items: [
          { type: 'custom-membersDropdown', href: membersHref, label: english ? 'Members Site' : 'メンバーサイト', position: 'left', className: 'gnavi-tab' },
          { type: 'custom-newsDropdown', href: newsHref, label: english ? 'Lestania News' : 'レスタニアニュース', position: 'left', className: 'gnavi-tab' },
          { type: 'custom-manualPlatformDropdown', href: manualHref, label: english ? 'Play Manual' : 'プレイマニュアル', position: 'left', className: 'gnavi-tab' },
          { type: 'custom-shopDropdown', to: '/', label: english ? 'Shop & Goods' : 'ショップ＆グッズ', position: 'left', className: 'gnavi-tab gnavi-current', activeBaseRegex: '.*' },
          { type: 'custom-startingDropdown', href: startingHref, label: english ? 'Starting Guide' : 'ゲームの始め方', position: 'left', className: 'gnavi-tab' },
          { href: mediaHref, label: english ? 'Media' : 'メディア', position: 'left', className: 'gnavi-tab' },
          { type: 'localeDropdown', position: 'right', className: 'gnavi-tab gnavi-simple' },
          { type: 'html', position: 'right', value: '<a class="gnavi-tab gnavi-simple" href="' + ingameHref + '" target="_self">' + (english ? 'In-game' : 'インゲーム版') + '</a>' },
        ],
      },
      prism: { theme: prismThemes.github },
    }),
};

export default config;
