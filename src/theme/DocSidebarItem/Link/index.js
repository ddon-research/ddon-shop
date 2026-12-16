import React from 'react';
import clsx from 'clsx';
import { ThemeClassNames } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import DocSidebarItemLink from '@theme-original/DocSidebarItem/Link';

export default function DocSidebarItemLinkWrapper(props) {
  const { item, level } = props;
  const subPath = item?.customProps?.ingameSubPath;
  const { i18n, siteConfig } = useDocusaurusContext();
  if (subPath) {
    const isEn = i18n.currentLocale === 'en';
    const rootBase = isEn && siteConfig.baseUrl.endsWith('/en/')
      ? siteConfig.baseUrl.slice(0, -3)
      : siteConfig.baseUrl;
    const href = `${rootBase}${isEn ? 'ingame-en' : 'ingame'}/${subPath}/`;
    return (
      <li
        className={clsx(
          ThemeClassNames.docs.docSidebarItemLink,
          ThemeClassNames.docs.docSidebarItemLinkLevel(level),
          'menu__list-item',
          item.className,
        )}
        key={item.label}>
        <a className="menu__link" href={href}>
          {item.label}
        </a>
      </li>
    );
  }
  return <DocSidebarItemLink {...props} />;
}
