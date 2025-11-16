import type { Meta, StoryObj } from '@storybook/react';
import AdCard from './AdCard';
import { Ad } from '../../types';

const meta: Meta<typeof AdCard> = {
  title: 'Components/AdCard',
  component: AdCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof AdCard>;

const mockAd: Ad = {
  id: 1,
  title: 'iPhone 15 Pro Max 256GB',
  price: 89990,
  category: 'Электроника',
  createdAt: '2024-01-15T10:30:00Z',
  images: ['https://via.placeholder.com/300'],
};

export const Default: Story = {
  args: {
    ad: mockAd,
    onClick: () => console.log('Card clicked'),
  },
};