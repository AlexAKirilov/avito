import type { Meta, StoryObj } from '@storybook/react';
import SellerInfo from './SellerInfo';

const meta: Meta<typeof SellerInfo> = {
  title: 'Components/SellerInfo',
  component: SellerInfo,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof SellerInfo>;

export const Default: Story = {
  args: {
    seller: {
      name: 'Иван Иванов',
      rating: 4.8,
      totalAds: 15,
    },
  },
};

export const WithoutRating: Story = {
  args: {
    seller: {
      name: 'Петр Петров',
      totalAds: 5,
    },
  },
};

export const WithoutAds: Story = {
  args: {
    seller: {
      name: 'Мария Сидорова',
      rating: 5.0,
    },
  },
};

export const Minimal: Story = {
  args: {
    seller: {
      name: 'Алексей Алексеев',
    },
  },
};

