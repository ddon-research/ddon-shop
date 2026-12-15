import React from 'react';
import Navbar from '@theme-original/Navbar';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useLocation } from '@docusaurus/router';
import frames from '@site/src/data/frame.generated.json';

function Crumbs() {
  const base = useBaseUrl('/');
  const { pathname } = useLocation();
  const id = pathname.startsWith(base) ? pathname.slice(base.length).replace(/\/$/, '') : '';
  const frame = frames[id] || frames[id || 'index'];
  const trail = frame?.crumbs || [];
  return (
    <div className="pm-crumbs">
      <ol>
        <li>{trail.length ? <Link to="/">ショップ＆グッズ</Link> : <span>ショップ＆グッズ</span>}</li>
        {trail.map((t, i) => {
          const isLast = i === trail.length - 1;
          return (
            <li key={i}>
              {!isLast && t.id ? <Link to={`/${t.id}`}>{t.label}</Link> : <span>{t.label}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function NavbarWrapper(props) {
  return (
    <div className="pm-header-wrap">
      <Navbar {...props} />
      <Crumbs />
    </div>
  );
}
