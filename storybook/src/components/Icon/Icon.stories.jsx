import { Icon } from './Icon.jsx';

export default {
  title: 'Icons/UI',
  component: Icon,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'UI 介面 icon（favorite / favorite-border）。顏色透過 color token 控制。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: ['favorite', 'favorite-border'],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    color: {
      control: 'inline-radio',
      options: ['default', 'subtle', 'active', 'inverse', 'disabled'],
    },
  },
};

export const Default = {
  args: { name: 'favorite', size: 'md', color: 'default' },
};

export const FavoriteActive = {
  name: 'favorite — active（實心＋紅色）',
  args: { name: 'favorite', size: 'lg', color: 'active' },
};

export const FavoriteBorderSubtle = {
  name: 'favorite-border — subtle',
  args: { name: 'favorite-border', size: 'lg', color: 'subtle' },
};

export const Sizes = {
  name: '尺寸展示（sm / md / lg / xl）',
  args: { name: 'favorite' },
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {['sm', 'md', 'lg', 'xl'].map((s) => (
        <div key={s} style={{ textAlign: 'center' }}>
          <Icon {...args} size={s} />
          <div style={{ fontSize: 12, marginTop: 8 }}>{s}</div>
        </div>
      ))}
    </div>
  ),
};

export const Colors = {
  name: '顏色展示（五種色 token）',
  args: { name: 'favorite', size: 'lg' },
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      {['default', 'subtle', 'active', 'disabled'].map((c) => (
        <div key={c} style={{ textAlign: 'center' }}>
          <Icon {...args} color={c} />
          <div style={{ fontSize: 12, marginTop: 8 }}>{c}</div>
        </div>
      ))}
      <div
        style={{
          textAlign: 'center',
          padding: 12,
          background: 'var(--ds-sys-color-surface-inverse)',
          borderRadius: 8,
        }}
      >
        <Icon {...args} color="inverse" />
        <div
          style={{
            fontSize: 12,
            marginTop: 8,
            color: 'var(--ds-sys-color-on-surface-inverse)',
          }}
        >
          inverse
        </div>
      </div>
    </div>
  ),
};

export const AllUiIcons = {
  name: '全部 UI icon',
  args: { size: 'lg', color: 'default', name: 'favorite' },
  render: (args) => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
      {['favorite', 'favorite-border'].map((n) => (
        <div key={n} style={{ textAlign: 'center' }}>
          <Icon {...args} name={n} />
          <div style={{ fontSize: 12, marginTop: 8 }}>{n}</div>
        </div>
      ))}
    </div>
  ),
};
