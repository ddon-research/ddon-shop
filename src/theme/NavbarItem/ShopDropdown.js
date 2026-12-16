import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import DefaultNavbarItem from '@theme-original/NavbarItem/DefaultNavbarItem';
import { useLocale } from '@site/src/components/locale';
import sidebars from '@site/sidebars.generated.json';

const SKIP_CATEGORIES = new Set(['インゲーム詳細ページ', 'グッズ', 'トレジャーズロット履歴', 'その他（Web）']);
const DISPLAY_LABEL = {
  冒険パスポート: 'パスポート',
  バトル: '戦闘',
};

const toPath = (id) => (id === 'index' ? '/' : '/' + id);

const buildMenu = () => {
  const rawCats = new Map();
  for (const entry of sidebars.shop || []) {
    if (entry.type === 'category' && !SKIP_CATEGORIES.has(entry.label)) {
      rawCats.set(entry.label, entry.items || []);
    }
  }
  const extraOthers = sidebars.shop.find((e) => e.type === 'category' && e.label === 'その他（Web）')?.items || [];
  const entries = [
    { key: 'stone', label: '黄金石', to: '/payment/stone/top', items: null },
  ];
  for (const catName of ['冒険パスポート', 'オプションコース', 'トレジャーズロット', 'バトル', '会話・キャラクター', 'その他']) {
    const items = [...(rawCats.get(catName) || [])];
    if (catName === 'その他') items.push(...extraOthers);
    entries.push({
      key: catName,
      label: DISPLAY_LABEL[catName] || catName,
      to: null,
      items: items.map((it) => ({ id: it.id, label: it.label, to: toPath(it.id) })),
    });
  }
  return entries;
};

const MENU_ENTRIES = buildMenu();

export default function ShopDropdown({ type: _type, ...props }) {
  const [open, setOpen] = useState(false);
  const { trLabel } = useLocale();

  if (props.mobile) {
    return <DefaultNavbarItem {...props} />;
  }

  return (
    <div
      className={`navbar__item pm-gnavi-shop${open ? ' is-open' : ''}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <DefaultNavbarItem {...props} />
      <ul className="pm-gnavi-shop-menu">
        {MENU_ENTRIES.map((item) => (
          <li
            key={item.key}
            className={`pm-gnavi-shop-item${item.items?.length ? ' has-children' : ''}`}
          >
            {item.to ? (
              <Link to={item.to} onClick={() => setOpen(false)}>
                {trLabel(item.label)}
              </Link>
            ) : (
              <>
                <span className="pm-gnavi-shop-label">{trLabel(item.label)}</span>
                {item.items?.length ? (
                  <ul className="pm-gnavi-shop-sub">
                    {item.items.map((sub) => (
                      <li key={sub.id}>
                        <Link to={sub.to} onClick={() => setOpen(false)}>
                          {trLabel(sub.label)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
