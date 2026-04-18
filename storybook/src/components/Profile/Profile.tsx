import type { CSSProperties } from 'react';
import '../../styles/tokens.css';
import { Avatar, type AvatarSize } from '../Avatar/Avatar';

/**
 * Profile 元件（依 Figma 1:308）
 *
 * 結構：Avatar (120) + name (32px Black uppercase) + info (18px Bold gray)
 * Composition：reuse 既有 Avatar（符合 skill composition 原則）
 */

export type ProfileProps = {
  src?: string;
  name?: string;
  info?: string;
  avatarSize?: AvatarSize;
  className?: string;
  style?: CSSProperties;
};

export function Profile({
  src,
  name = 'User name',
  info = 'User info',
  avatarSize = 'xl',
  className,
  style,
}: ProfileProps) {
  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--ds-comp-profile-gap-avatar)',
        ...style,
      }}
    >
      <Avatar src={src} name={name} size={avatarSize} />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--ds-comp-profile-gap-info)',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 900,
            fontSize: 'var(--ds-comp-profile-name-size)',
            color: 'var(--ds-comp-profile-name-color)',
            textTransform: 'uppercase',
            lineHeight: 1.1,
          }}
        >
          {name}
        </p>
        <p
          style={{
            margin: 0,
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 700,
            fontSize: 'var(--ds-comp-profile-info-size)',
            color: 'var(--ds-comp-profile-info-color)',
            lineHeight: 1.3,
          }}
        >
          {info}
        </p>
      </div>
    </div>
  );
}
