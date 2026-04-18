import { Button } from './Button.tsx';

export default {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Button 元件（依 Figma 1:314）。4 個 variants: default / light / text / like。like 有 active 狀態（實心粉紅愛心）。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'light', 'text', 'like'],
    },
    active: { control: 'boolean' },
    compact: { control: 'boolean' },
    disabled: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    label: { control: 'text' },
  },
};

export const Default = {
  args: { variant: 'default', label: '註冊 / 登入', showIcon: false },
};

export const Light = {
  args: { variant: 'light', label: '使用其他方式', showIcon: false },
};

export const TextButton = {
  name: 'Text',
  args: { variant: 'text', label: '忘記密碼？', showIcon: false },
};

export const LikeInactive = {
  name: 'Like（未點擊）',
  args: { variant: 'like', label: '收藏', active: false },
};

export const LikeActive = {
  name: 'Like（已點擊 — 粉紅實心）',
  args: { variant: 'like', label: '已收藏', active: true },
};

export const Hover = {
  name: 'Hover（pseudo — 滑鼠移上去 / 用 Storybook hover toolbar）',
  args: { variant: 'default', label: 'Hover me', showIcon: false },
  parameters: {
    docs: {
      description: {
        story:
          '滑鼠移到按鈕上會升起 + 陰影 + 微透明。實際請用滑鼠 hover 看效果。',
      },
    },
  },
};

export const FocusVisible = {
  name: 'Focus Visible（鍵盤 Tab 顯示焦點環）',
  args: { variant: 'default', label: 'Tab to me', showIcon: false },
  parameters: {
    docs: {
      description: {
        story:
          '用鍵盤 Tab 切到按鈕時顯示紅色 outline focus ring（accessibility）。',
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <p style={{ fontSize: 12, color: '#666' }}>
        試試：點擊頁面任一處，按 <kbd>Tab</kbd> 切到按鈕，會看到 focus ring。
      </p>
      <Button {...args} />
    </div>
  ),
};

export const Disabled = {
  name: 'Disabled（不可點擊）',
  args: { variant: 'default', label: 'Disabled', disabled: true, showIcon: false },
};

export const DisabledAllVariants = {
  name: 'Disabled — 全 variants',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        alignItems: 'flex-start',
      }}
    >
      <Button variant="default" label="Disabled default" disabled showIcon={false} />
      <Button variant="light" label="Disabled light" disabled showIcon={false} />
      <Button variant="text" label="Disabled text" disabled showIcon={false} />
      <Button variant="like" label="Disabled like" disabled />
    </div>
  ),
};

export const Compact = {
  name: 'Compact（小版，給產品內嵌用）',
  args: { variant: 'default', label: '部署', compact: true, showIcon: false },
};

export const BigVsCompact = {
  name: '大版 vs 小版對照',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <div style={{ fontSize: 12, color: '#666' }}>Figma 原大版（400px 寬）</div>
      <Button variant="default" label="註冊 / 登入" showIcon={false} />
      <div style={{ fontSize: 12, color: '#666', marginTop: 16 }}>Compact 小版（自動寬）</div>
      <div style={{ display: 'flex', gap: 12 }}>
        <Button variant="default" compact label="部署" showIcon={false} />
        <Button variant="light" compact label="取消" showIcon={false} />
      </div>
    </div>
  ),
};

export const AllVariants = {
  name: '全部 variants 一覽',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        alignItems: 'flex-start',
      }}
    >
      <Button variant="default" label="Default（主要動作）" showIcon={false} />
      <Button variant="light" label="Light（次要動作）" showIcon={false} />
      <Button variant="text" label="Text（文字連結）" showIcon={false} />
      <div style={{ display: 'flex', gap: 24 }}>
        <Button variant="like" label="收藏" active={false} />
        <Button variant="like" label="已收藏" active={true} />
      </div>
    </div>
  ),
};
