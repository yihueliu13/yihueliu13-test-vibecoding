import type { CSSProperties } from 'react';
import '../../styles/tokens.css';
import { icons as svgMap } from './icons-data.js';

/**
 * Icon 元件（通用 wrapper）
 *
 * 規則（依 design-system-governance skill）：
 *   - 尺寸 / 顏色只走 token（不 hardcode）
 *   - UI icon 與反白社群 icon 的 fill 會被替換成 currentColor，可透過 color token 改色
 *   - 原色社群 icon（-original）保留品牌色
 */

export type IconSize = 'sm' | 'md' | 'lg' | 'xl';

export type IconColor =
  | 'default'
  | 'subtle'
  | 'active'
  | 'inverse'
  | 'disabled'
  | 'inherit';

export type IconProps = {
  name: string;
  size?: IconSize;
  color?: IconColor;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};

const sizeToken: Record<IconSize, string> = {
  sm: 'var(--ds-comp-icon-size-sm)',
  md: 'var(--ds-comp-icon-size-md)',
  lg: 'var(--ds-comp-icon-size-lg)',
  xl: 'var(--ds-comp-icon-size-xl)',
};

const colorToken: Record<IconColor, string> = {
  default: 'var(--ds-comp-icon-color-default)',
  subtle: 'var(--ds-comp-icon-color-subtle)',
  active: 'var(--ds-comp-icon-color-active)',
  inverse: 'var(--ds-comp-icon-color-inverse)',
  disabled: 'var(--ds-comp-icon-color-disabled)',
  inherit: 'currentColor',
};

function prepareSvg(name: string, raw: string): string {
  const isUiIcon = !name.includes('-original') && !name.includes('-negative');
  const isNegative = name.endsWith('-negative');
  if (isUiIcon) {
    return raw.replace(/fill="black"/g, 'fill="currentColor"');
  }
  if (isNegative) {
    return raw.replace(/fill="white"/g, 'fill="currentColor"');
  }
  return raw;
}

export function Icon({
  name,
  size = 'md',
  color = 'default',
  ariaLabel,
  className,
  style,
}: IconProps) {
  const raw = (svgMap as Record<string, string>)[name];
  if (!raw) {
    return (
      <span
        role="img"
        aria-label={`missing icon: ${name}`}
        style={{
          display: 'inline-block',
          width: sizeToken[size],
          height: sizeToken[size],
          background: 'var(--ds-ref-color-gray-300)',
        }}
      />
    );
  }

  const html = prepareSvg(name, raw).replace(
    /<svg([^>]*)width="\d+"([^>]*)height="\d+"/,
    '<svg$1width="100%"$2height="100%"'
  );

  return (
    <span
      role="img"
      aria-label={ariaLabel ?? name}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: sizeToken[size],
        height: sizeToken[size],
        color: colorToken[color],
        transition: 'var(--ds-comp-icon-transition)',
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export const iconNames: string[] = Object.keys(svgMap as Record<string, string>).sort();
