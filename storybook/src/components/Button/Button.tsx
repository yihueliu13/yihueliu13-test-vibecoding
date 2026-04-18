'use client';

import { useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import '../../styles/tokens.css';
import './button.css';
import { Icon } from '../Icon/Icon';

/**
 * Button 元件（依 Figma 1:314 + design-system-governance skill 完整合規）
 *
 * Variants：default / light / text / like
 * States：hover / focus-visible（鍵盤）/ disabled / active（like）
 *
 * 相容舊：primary → default、secondary → light
 */

export type ButtonVariant = 'default' | 'light' | 'text' | 'like' | 'primary' | 'secondary';
type ResolvedVariant = 'default' | 'light' | 'text' | 'like';

export type ButtonProps = {
  children?: ReactNode;
  label?: ReactNode;
  variant?: ButtonVariant;
  active?: boolean;
  compact?: boolean;
  disabled?: boolean;
  iconName?: string;
  showIcon?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  style?: CSSProperties;
};

const variantAlias: Partial<Record<ButtonVariant, ResolvedVariant>> = {
  primary: 'default',
  secondary: 'light',
};

type ResolveStyleArgs = {
  variant: ResolvedVariant;
  active: boolean;
  compact: boolean;
  disabled: boolean;
};

function resolveStyle({ variant, active, compact, disabled }: ResolveStyleArgs): CSSProperties {
  const base: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--ds-comp-button-gap)',
    fontSize: compact
      ? 'var(--ds-comp-button-compact-font-size)'
      : 'var(--ds-comp-button-font-size)',
    fontWeight: 'var(--ds-comp-button-font-weight)' as CSSProperties['fontWeight'],
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'Inter, system-ui, sans-serif',
    transition: 'var(--ds-comp-button-transition)',
    textAlign: 'center',
  };

  const filledPadding = compact
    ? 'var(--ds-comp-button-compact-padding-y) var(--ds-comp-button-compact-padding-x)'
    : 'var(--ds-comp-button-padding-y) var(--ds-comp-button-padding-x)';
  const filledRadius = compact
    ? 'var(--ds-comp-button-compact-radius)'
    : 'var(--ds-comp-button-radius)';
  const filledWidth = compact ? 'auto' : 'var(--ds-comp-button-width)';

  // disabled state（依 sys-color-surface-disabled 配對）
  if (disabled && (variant === 'default' || variant === 'light')) {
    return {
      ...base,
      width: filledWidth,
      padding: filledPadding,
      borderRadius: filledRadius,
      background: 'var(--ds-comp-button-disabled-bg)',
      color: 'var(--ds-comp-button-disabled-label)',
    };
  }

  if (variant === 'default') {
    return {
      ...base,
      width: filledWidth,
      padding: filledPadding,
      borderRadius: filledRadius,
      background: 'var(--ds-comp-button-default-bg)',
      color: 'var(--ds-comp-button-default-label)',
    };
  }
  if (variant === 'light') {
    return {
      ...base,
      width: filledWidth,
      padding: filledPadding,
      borderRadius: filledRadius,
      background: 'var(--ds-comp-button-light-bg)',
      color: 'var(--ds-comp-button-light-label)',
      border: '1px solid var(--ds-comp-button-light-border)',
    };
  }
  if (variant === 'text') {
    return {
      ...base,
      padding: 0,
      background: 'transparent',
      color: disabled
        ? 'var(--ds-comp-button-disabled-label)'
        : 'var(--ds-comp-button-text-label)',
    };
  }
  // like
  return {
    ...base,
    padding: 0,
    background: 'transparent',
    color: disabled
      ? 'var(--ds-comp-button-disabled-label)'
      : active
      ? 'var(--ds-comp-button-like-active-label)'
      : 'var(--ds-comp-button-like-label)',
  };
}

export function Button({
  children,
  label,
  variant = 'default',
  active = false,
  compact = false,
  disabled = false,
  iconName,
  showIcon = true,
  onClick,
  type = 'button',
  className,
  style,
}: ButtonProps) {
  const resolved: ResolvedVariant = variantAlias[variant] ?? (variant as ResolvedVariant);
  const content = label ?? children;

  let defaultIcon = iconName;
  if (!defaultIcon && resolved === 'like') {
    defaultIcon = active ? 'favorite' : 'favorite-border';
  }

  const iconSize = compact ? 'sm' : 'md';
  const [hover, setHover] = useState(false);
  const [pulse, setPulse] = useState(false);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (resolved === 'like') {
      setPulse(true);
      setTimeout(() => setPulse(false), 600);
    }
    onClick?.(e);
  };

  const isFilled = resolved === 'default' || resolved === 'light';
  const hoverStyle: CSSProperties =
    hover && isFilled && !disabled
      ? {
          transform: 'translateY(calc(-1 * var(--ds-ref-size-2)))',
          boxShadow: 'var(--ds-sys-elevation-hover)',
          opacity: 0.92,
        }
      : { transform: 'translateY(0)', boxShadow: 'var(--ds-sys-elevation-0)' };

  return (
    <button
      type={type}
      onClick={handleClick}
      onMouseEnter={() => !disabled && setHover(true)}
      onMouseLeave={() => setHover(false)}
      disabled={disabled}
      className={`ds-button ${className ?? ''}`.trim()}
      style={{
        ...resolveStyle({
          variant: resolved,
          active,
          compact,
          disabled,
        }),
        transition:
          'transform var(--ds-sys-motion-duration-fast) var(--ds-sys-motion-easing-standard), box-shadow var(--ds-sys-motion-duration-fast) var(--ds-sys-motion-easing-standard), opacity var(--ds-sys-motion-duration-fast) var(--ds-sys-motion-easing-standard), color var(--ds-sys-motion-duration-fast) var(--ds-sys-motion-easing-standard), background-color var(--ds-sys-motion-duration-fast) var(--ds-sys-motion-easing-standard)',
        ...hoverStyle,
        ...style,
      }}
    >
      {defaultIcon && showIcon && (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            animation:
              pulse && !disabled
                ? 'ds-heart-pop var(--ds-sys-motion-duration-pop) var(--ds-sys-motion-easing-standard)'
                : undefined,
          }}
        >
          <Icon name={defaultIcon} size={iconSize} color="inherit" />
        </span>
      )}
      {content}
    </button>
  );
}
