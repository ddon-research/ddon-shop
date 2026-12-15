import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

export function Img({ src, ...rest }) {
  return <img src={useBaseUrl(`/img/${src}`)} loading="lazy" {...rest} />;
}

export function MissingImg({ src, alt, width, height, className, ...rest }) {
  return (
    <span {...rest} className={className ? `missing-img ${className}` : 'missing-img'} title={src} data-missing={src}>
      {alt ? `[${alt}]` : '[画像未保存]'}
    </span>
  );
}
