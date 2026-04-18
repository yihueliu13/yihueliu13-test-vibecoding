import { Avatar } from './Avatar.tsx';
import samplePng from './sample-avatar.png';

export default {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '圓形頭像元件。有 `src` 時顯示圖片，沒有時 fallback 顯示名字縮寫。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
};

// 本地 PNG 假圖（ui-avatars.com 產生，紫底白字 "KL"）— 永遠顯示
const SAMPLE_SRC = samplePng;

export const Default = {
  args: {
    src: SAMPLE_SRC,
    alt: 'Sample user',
    size: 'xl',
  },
};

export const Fallback = {
  name: 'Fallback（無圖片顯示縮寫）',
  args: {
    name: 'Kay Liu',
    size: 'xl',
  },
};

export const Sizes = {
  name: '尺寸展示（sm / md / lg / xl）',
  args: { src: SAMPLE_SRC, alt: 'user' },
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {['sm', 'md', 'lg', 'xl'].map((s) => (
        <div key={s} style={{ textAlign: 'center' }}>
          <Avatar {...args} size={s} />
          <div style={{ fontSize: 12, marginTop: 8 }}>{s}</div>
        </div>
      ))}
    </div>
  ),
};

export const FallbackSizes = {
  name: 'Fallback 各尺寸',
  args: { name: 'Jane Doe' },
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {['sm', 'md', 'lg', 'xl'].map((s) => (
        <div key={s} style={{ textAlign: 'center' }}>
          <Avatar {...args} size={s} />
          <div style={{ fontSize: 12, marginTop: 8 }}>{s}</div>
        </div>
      ))}
    </div>
  ),
};
