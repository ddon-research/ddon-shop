// @ts-check
// The DDON Shop & Goods preservation site (members.dd-on.jp/shop/*).
// GitHub Pages serves it at https://ddon-research.github.io/ddon-shop/ ;
// `npm run build:server` emits `build-server/ingame/` for ddon-s2-server (/web/shop/).
import { themes as prismThemes } from 'prism-react-renderer';

const baseUrl = process.env.DDON_SHOP_BASE_URL || '/ddon-shop/';
const manualHref = baseUrl === '/web/shop/' ? '/web/manual/' : 'https://ddon-research.github.io/ddon-manual/';
const tab = (ja) => `<span class="gnavi-tab">${ja}</span>`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'ドラゴンズドグマ オンライン ショップ＆グッズ',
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
    locales: ['ja'],
    localeConfigs: { ja: { label: '日本語', htmlLang: 'ja' } },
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
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
      navbar: {
        items: [
          { type: 'html', position: 'left', value: tab('メンバーサイト') },
          { type: 'html', position: 'left', value: tab('レスタニアニュース') },
          { type: 'html', position: 'left', value: '<a class="gnavi-tab" href="' + manualHref + '" target="_blank" rel="noopener noreferrer">プレイマニュアル</a>' },
          { type: 'custom-shopDropdown', to: '/', label: 'ショップ＆グッズ', position: 'left', className: 'gnavi-tab gnavi-current', activeBaseRegex: '.*' },
          { type: 'html', position: 'right', value: '<a class="gnavi-tab gnavi-simple" href="' + baseUrl + 'ingame/index.html" target="_self">インゲーム版</a>' },
        ],
      },
      prism: { theme: prismThemes.github },
    }),
};

export default config;
