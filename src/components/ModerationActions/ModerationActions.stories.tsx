import type { Meta, StoryObj } from '@storybook/react';
import ModerationActions from './ModerationActions';

const meta: Meta<typeof ModerationActions> = {
  title: 'Components/ModerationActions',
  component: ModerationActions,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof ModerationActions>;

export const Default: Story = {
  args: {
    onApprove: () => console.log('Approved'),
    onReject: () => console.log('Rejected'),
    onRequestChanges: () => console.log('Request changes'),
  },
};