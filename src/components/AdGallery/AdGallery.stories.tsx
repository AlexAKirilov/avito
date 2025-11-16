import type { Meta, StoryObj } from '@storybook/react';
import AdGallery from './AdGallery';

const meta: Meta<typeof AdGallery> = {
  title: 'Components/AdGallery',
  component: AdGallery,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof AdGallery>;

export const Default: Story = {
  args: {
    images: [
      'https://via.placeholder.com/400x300',
      'https://via.placeholder.com/400x300',
      'https://via.placeholder.com/400x300',
    ],
  },
};

export const SingleImage: Story = {
  args: {
    images: ['https://via.placeholder.com/400x300'],
  },
};

export const ManyImages: Story = {
  args: {
    images: [
      'https://via.placeholder.com/400x300',
      'https://via.placeholder.com/400x300',
      'https://via.placeholder.com/400x300',
      'https://via.placeholder.com/400x300',
      'https://via.placeholder.com/400x300',
    ],
  },
};

