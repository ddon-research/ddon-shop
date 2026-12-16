import React, { useEffect, useRef } from 'react';
import Link from '@docusaurus/Link';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import ContentVisibility from '@theme/ContentVisibility';
import DocItemContent from '@theme/DocItem/Content';
import PageTopButton from '@site/src/components/PageTopButton';
import { useLocale } from '@site/src/components/locale';
import dates from '@site/src/data/dates.generated.json';

function PageDates({ id }) {
  const { words } = useLocale();
  const d = dates[id];
  const orig = (d?.origPath || '').replace(/^shop\/?/, '');
  const archiveHistoryUrl = 'https://web.archive.org/web/*/https://members.dd-on.jp/shop/' + orig;
  if (!d || !d.captured) return null;
  return (
    <p className="pm-dates">
      {words.capturedLabel}
      {d.url ? (
        <a href={d.url} target="_blank" rel="noopener noreferrer">
          {d.captured}
        </a>
      ) : (
        d.captured
      )}
      {' ('}
      <a href={archiveHistoryUrl} target="_blank" rel="noopener noreferrer">
        {words.allCaptures}
      </a>
      {')'}
    </p>
  );
}

export default function DocItemLayout({ children }) {
  const { metadata } = useDoc();
  const { frames, words } = useLocale();
  const frame = frames[metadata.id];
  const titleClass = frame?.titleClass || 'title_shop';
  const prevLink = metadata.previous ? { to: metadata.previous.permalink, label: metadata.previous.title } : null;
  const nextLink = metadata.next ? { to: metadata.next.permalink, label: metadata.next.title } : null;
  const articleRef = useRef(null);

  useEffect(() => {
    const root = articleRef.current;
    if (!root) return undefined;
    const cleanups = [];
    for (const tabBar of root.querySelectorAll('._parts_ui_defultTab')) {
      const items = [...tabBar.querySelectorAll('li[id^="tab"]')];
      const tabs = items
        .map((li) => ({
          li,
          link: li.querySelector('a, span'),
          panel: document.getElementById(li.id.replace(/^tab/, 'lotList')),
        }))
        .filter((t) => t.link && t.panel);
      if (tabs.length < 2) continue;

      const activate = (selected) => {
        for (const t of tabs) {
          const isSel = t === selected;
          t.link.classList.toggle('active', isSel);
          t.panel.style.display = isSel ? 'block' : 'none';
        }
      };

      const initial = tabs.find((t) => t.link.classList.contains('active')) || tabs[0];
      activate(initial);

      for (const t of tabs) {
        const onClick = (e) => {
          e.preventDefault();
          activate(t);
        };
        t.link.addEventListener('click', onClick);
        cleanups.push(() => t.link.removeEventListener('click', onClick));
      }
    }
    return () => {
      for (const fn of cleanups) fn();
    };
  }, [metadata.id]);

  return (
    <>
      <div className="pm-panel">
        <div className="pm-panel-head">
          <p className={`pm-panel-title ${titleClass}`}>{frame?.sectionLabel || words.shop}</p>
        </div>
        <div className="pm-main">
          <ContentVisibility metadata={metadata} />
          <article ref={articleRef}>
            <DocItemContent>{children}</DocItemContent>
          </article>
        </div>
        <footer className="pm-panel-footer">
          <div className="pm-pager">
            <div className="prevBtn">{prevLink && <Link to={prevLink.to} title={prevLink.label}>{words.prev}</Link>}</div>
            <div className="nextBtn">{nextLink && <Link to={nextLink.to} title={nextLink.label}>{words.next}</Link>}</div>
          </div>
          <div className="pm-meta">
            <PageDates id={metadata.id} />
          </div>
        </footer>
      </div>
      <PageTopButton />
    </>
  );
}
