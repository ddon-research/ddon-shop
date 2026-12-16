import React from 'react';
import { useLocale } from '@site/src/components/locale';

const ARCHIVED_MEMBER_DOCS = new Set([
  '/info/detail/2/1110',
  '/info/detail/2/1433',
  '/info/detail/2/1712',
  '/info/detail/2/2131',
  '/info/detail/4/451',
  '/support/inquiry',
]);

export default function MissingLink({ page, children }) {
  const { locale, words } = useLocale();
  if (ARCHIVED_MEMBER_DOCS.has(page)) {
    const href = `https://ddon-research.github.io/ddon-members/${locale === 'en' ? 'en/' : ''}${page.slice(1)}`;
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (page === '/info/special/app_companion/top.html') {
    return (
      <a href="https://ddon-research.github.io/ddon-members/info/special/app_companion/top" target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <span className="missing-link" title={words.missingPage(page)}>
      {children}
    </span>
  );
}
