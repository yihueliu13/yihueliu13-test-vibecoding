'use client';

import { useState } from 'react';
import '../../styles/tokens.css';

const sizeToken = {
  sm: 'var(--ds-comp-avatar-size-sm)',
  md: 'var(--ds-comp-avatar-size-md)',
  lg: 'var(--ds-comp-avatar-size-lg)',
  xl: 'var(--ds-comp-avatar-size-xl)',
};

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase() || '?';
}

export function Avatar({
  src,
  alt = '',
  name,
  size = 'xl',
  className,
  style,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const dim = sizeToken[size];
  const shouldShowImg = src && !imgFailed;
  const commonStyle = {
    width: dim,
    height: dim,
    borderRadius: 'var(--ds-comp-avatar-radius)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
    ...style,
  };

  if (shouldShowImg) {
    return (
      <img
        src={src}
        alt={alt || name || 'avatar'}
        className={className}
        onError={() => setImgFailed(true)}
        style={{
          ...commonStyle,
          objectFit: 'cover',
        }}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={alt || name || 'avatar'}
      className={className}
      style={{
        ...commonStyle,
        background: 'var(--ds-comp-avatar-bg-fallback)',
        color: 'var(--ds-comp-avatar-color-fallback)',
        fontSize: `calc(${dim} * 0.4)`,
        fontWeight: 600,
        userSelect: 'none',
      }}
    >
      {getInitials(name)}
    </span>
  );
}
