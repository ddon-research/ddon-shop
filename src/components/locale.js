// Frame metadata, labels, and UI strings in the current Docusaurus locale ('ja' or 'en').
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import framesJa from '@site/src/data/frame.generated.json';
import framesEn from '@site/src/data/frame.en.generated.json';
import labelsEn from '@site/src/data/labels.en.generated.json';

const WORDS = {
  ja: {
    shop: 'ショップ＆グッズ',
    title: 'ドラゴンズドグマ オンライン ショップ＆グッズ',
    capturedLabel: 'Wayback Machine 保存日: ',
    allCaptures: 'すべての保存履歴',
    close: '閉じる',
    keyword: 'キーワードを入力',
    search: '検索',
    hits: (q, n) => `「${q}」の検索結果（${n}件）`,
    missingPage: (p) => `未保存のページ: ${p}`,
    missingImg: '[画像未保存]',
    pageTop: 'ページTOPへ戻る',
    snsHead: 'SNSでも運営情報を配信しています',
    prev: 'PREV',
    next: 'NEXT',
  },
  en: {
    shop: 'Shop & Goods',
    title: "Dragon's Dogma Online Shop & Goods",
    capturedLabel: 'Captured on ',
    allCaptures: 'all captures on Wayback Machine',
    close: 'Close',
    keyword: 'Enter a keyword',
    search: 'Search',
    hits: (q, n) => `"${q}": ${n} found`,
    missingPage: (p) => `Page never captured: ${p}`,
    missingImg: '[image missing]',
    pageTop: 'Back to top',
    snsHead: 'Follow us on social media',
    prev: 'PREV',
    next: 'NEXT',
  },
};

export function useLocale() {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale === 'en' ? 'en' : 'ja';
  const trLabel = (ja) => (locale === 'en' ? labelsEn[ja] || ja : ja);
  return {
    locale,
    frames: locale === 'en' ? framesEn : framesJa,
    words: WORDS[locale],
    trLabel,
  };
}
