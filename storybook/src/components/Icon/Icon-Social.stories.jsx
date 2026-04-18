import { Icon } from './Icon.jsx';

const PLATFORMS = [
  'facebook', 'x-twitter', 'instagram', 'linkedin', 'google',
  'youtube', 'apple', 'pinterest', 'medium', 'github',
  'threads', 'whatsapp', 'figma', 'dribbble', 'discord',
  'tiktok', 'tumblr', 'telegram', 'bluesky', 'spotify',
  'twitch', 'messenger',
];

export default {
  title: 'Icons/Social',
  component: Icon,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '22 個社群平台 × 2 配色（Original 原色 / Negative 反白）= 44 個 icon。反白版使用 currentColor，可透過 color token 改色。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: [
        ...PLATFORMS.map((p) => `${p}-original`),
        ...PLATFORMS.map((p) => `${p}-negative`),
      ],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
};

export const Default = {
  args: { name: 'facebook-original', size: 'xl' },
};

export const AllOriginal = {
  name: '全部原色（22 個）',
  args: { name: 'facebook-original', size: 'xl' },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',
        gap: 24,
        alignItems: 'center',
      }}
    >
      {PLATFORMS.map((p) => (
        <div key={p} style={{ textAlign: 'center' }}>
          <Icon {...args} name={`${p}-original`} />
          <div style={{ fontSize: 11, marginTop: 8 }}>{p}</div>
        </div>
      ))}
    </div>
  ),
};

export const AllNegativeOnDark = {
  name: '全部反白（22 個，深色底）',
  args: { name: 'facebook-negative', size: 'xl' },
  render: (args) => (
    <div
      style={{
        background: 'var(--ds-sys-color-surface-inverse)',
        padding: 24,
        borderRadius: 12,
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',
        gap: 24,
        alignItems: 'center',
      }}
    >
      {PLATFORMS.map((p) => (
        <div
          key={p}
          style={{
            textAlign: 'center',
            color: 'var(--ds-sys-color-on-surface-inverse)',
          }}
        >
          <Icon {...args} name={`${p}-negative`} color="inverse" />
          <div style={{ fontSize: 11, marginTop: 8 }}>{p}</div>
        </div>
      ))}
    </div>
  ),
};

export const NegativeRecolor = {
  name: '反白版任意改色',
  args: { name: 'facebook-negative', size: 'xl' },
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      {['default', 'subtle', 'active', 'disabled'].map((c) => (
        <div key={c} style={{ textAlign: 'center' }}>
          <Icon {...args} color={c} />
          <div style={{ fontSize: 12, marginTop: 8 }}>{c}</div>
        </div>
      ))}
    </div>
  ),
};

export const Sizes = {
  name: '尺寸展示',
  args: { name: 'instagram-original' },
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      {['sm', 'md', 'lg', 'xl'].map((s) => (
        <div key={s} style={{ textAlign: 'center' }}>
          <Icon {...args} size={s} />
          <div style={{ fontSize: 12, marginTop: 8 }}>{s}</div>
        </div>
      ))}
    </div>
  ),
};
