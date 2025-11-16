import type { Meta, StoryObj } from '@storybook/react';
import AdInfo from './AdInfo';

const meta: Meta<typeof AdInfo> = {
  title: 'Components/AdInfo',
  component: AdInfo,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof AdInfo>;

export const Default: Story = {
  args: {
    title: 'iPhone 15 Pro Max 256GB',
    category: 'Электроника',
    description: 'Новый iPhone 15 Pro Max в отличном состоянии. Полный комплект, все аксессуары в наличии. Использовался аккуратно, без повреждений.',
  },
};

export const LongText: Story = {
  args: {
    title: 'Квартира в центре Москвы',
    category: 'Недвижимость',
    description: 'Просторная трехкомнатная квартира в центре Москвы. Отличное состояние, свежий ремонт. Балкон, лоджия. Рядом метро, школы, детские сады. Идеально для семьи. Рассмотрю обмен на меньшую квартиру с доплатой.',
  },
};

