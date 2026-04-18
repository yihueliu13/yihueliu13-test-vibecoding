import { Profile } from './Profile.tsx';
import samplePng from '../Avatar/sample-avatar.png';

export default {
  title: 'Components/Profile',
  component: Profile,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Profile 元件（依 Figma 1:308）= Avatar + 姓名 + 副標。reuse 既有 Avatar 元件組合而成。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    avatarSize: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
};

const SAMPLE_SRC = samplePng;

export const Default = {
  args: {
    src: SAMPLE_SRC,
    name: 'Kay Liu',
    info: 'Design Systems Engineer',
  },
};

export const Fallback = {
  name: 'Fallback（無頭像）',
  args: {
    name: 'Jane Doe',
    info: 'Product Designer',
  },
};

export const Sizes = {
  name: '不同 Avatar 尺寸',
  render: () => (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
      <Profile src={SAMPLE_SRC} name="小" info="avatar sm" avatarSize="sm" />
      <Profile src={SAMPLE_SRC} name="中" info="avatar md" avatarSize="md" />
      <Profile src={SAMPLE_SRC} name="大" info="avatar lg" avatarSize="lg" />
      <Profile src={SAMPLE_SRC} name="特大" info="avatar xl" avatarSize="xl" />
    </div>
  ),
};
