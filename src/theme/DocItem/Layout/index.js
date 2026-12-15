import React from 'react';
import Link from '@docusaurus/Link';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import ContentVisibility from '@theme/ContentVisibility';
import DocItemContent from '@theme/DocItem/Content';
import PageTopButton from '@site/src/components/PageTopButton';
import dates from '@site/src/data/dates.generated.json';
import frames from '@site/src/data/frame.generated.json';

function PageDates({ id }) {
  const d = dates[id];
  const orig = (d?.origPath || '').replace(/^shop\/?/, '');
  const archiveHistoryUrl = 'https://web.archive.org/web/*/https://members.dd-on.jp/shop/' + orig;
  if (!d || !d.captured) return null;
  return (
    <p className="pm-dates">
      Wayback Machine 保存日:{' '}
      {d.url ? (
        <a href={d.url} target="_blank" rel="noopener noreferrer">
          {d.captured}
        </a>
      ) : (
        d.captured
      )}
      {'（'}
      <a href={archiveHistoryUrl} target="_blank" rel="noopener noreferrer">
        すべての保存履歴
      </a>
      {'）'}
    </p>
  );
}

export default function DocItemLayout({ children }) {
  const { metadata } = useDoc();
  const frame = frames[metadata.id];
  const titleClass = frame?.titleClass || 'title_shop';
  const prevLink = metadata.previous ? { to: metadata.previous.permalink, label: metadata.previous.title } : null;
  const nextLink = metadata.next ? { to: metadata.next.permalink, label: metadata.next.title } : null;
  return (
    <>
      <div className="pm-panel">
        <div className="pm-panel-head">
          <p className={`pm-panel-title ${titleClass}`}>{frame?.sectionLabel || 'ショップ＆グッズ'}</p>
        </div>
        <div className="pm-main">
          <ContentVisibility metadata={metadata} />
          <article>
            <DocItemContent>{children}</DocItemContent>
          </article>
        </div>
        <footer className="pm-panel-footer">
          <div className="pm-pager">
            <div className="prevBtn">{prevLink && <Link to={prevLink.to} title={prevLink.label}>PREV</Link>}</div>
            <div className="nextBtn">{nextLink && <Link to={nextLink.to} title={nextLink.label}>NEXT</Link>}</div>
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
