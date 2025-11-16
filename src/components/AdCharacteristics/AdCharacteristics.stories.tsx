import type { Meta, StoryObj } from '@storybook/react';
import AdCharacteristics from './AdCharacteristics';

const meta: Meta<typeof AdCharacteristics> = {
  title: 'Components/AdCharacteristics',
  component: AdCharacteristics,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof AdCharacteristics>;

export const Default: Story = {
  args: {
    characteristics: {
      'Процессор': 'Apple A17 Pro',
      'Память': '256 GB',
      'Экран': '6.7" Super Retina XDR',
      'Камера': '48 Мп',
      'Батарея': '4422 мАч',
      'Цвет': 'Титан синий',
    },
  },
};

export const ManyCharacteristics: Story = {
  args: {
    characteristics: {
      'Процессор': 'Apple A17 Pro',
      'Память': '256 GB',
      'Экран': '6.7" Super Retina XDR',
      'Камера': '48 Мп',
      'Батарея': '4422 мАч',
      'Цвет': 'Титан синий',
      'Операционная система': 'iOS 17',
      'Вес': '221 г',
      'Размеры': '159.9 x 76.7 x 8.25 мм',
      'Связь': '5G, Wi-Fi 6E, Bluetooth 5.3',
    },
  },
};

