import React from 'react';

export default function MissingLink({ page, children }) {
  return (
    <span className="missing-link" title={`未保存のページ: ${page}`}>
      {children}
    </span>
  );
}
