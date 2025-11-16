import type { Meta, StoryObj } from '@storybook/react';
import ModerationHistory from './ModerationHistory';

const meta: Meta<typeof ModerationHistory> = {
  title: 'Components/ModerationHistory',
  component: ModerationHistory,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof ModerationHistory>;

export const Default: Story = {
  args: {
    history: [
      {
        id: 1,
        moderatorName: 'Иван Иванов',
        timestamp: '2024-01-15T10:30:00Z',
        action: 'approved',
      },
      {
        id: 2,
        moderatorName: 'Петр Петров',
        timestamp: '2024-01-14T15:20:00Z',
        action: 'rejected',
        reason: 'Некорректное описание',
      },
    ],
  },
};

export const Reasoned: Story = {
  args: {
    history: [
      {
        id: 1,
        moderatorName: 'Иван Иванов',
        timestamp: '2024-01-15T10:30:00Z',
        action: 'approved',
      },
      {
        id: 2,
        moderatorName: 'Петр Петров',
        timestamp: '2024-01-14T15:20:00Z',
        action: 'rejected',
        reason: 'Некорректное описание',
      },
      {
        id: 3,
        moderatorName: 'Мария Сидорова',
        timestamp: '2024-01-13T09:10:00Z',
        action: 'request-changes',
        reason: 'Проблемы с фото',
      },
    ],
  },
};

export const Comments: Story = {
  args: {
    history: [
      {
        id: 1,
        moderatorName: 'Иван Иванов',
        timestamp: '2024-01-15T10:30:00Z',
        action: 'rejected',
        reason: 'Другое',
        comment: 'Товар не соответствует описанию',
      },
      {
        id: 2,
        moderatorName: 'Петр Петров',
        timestamp: '2024-01-14T15:20:00Z',
        action: 'request-changes',
        reason: 'Другое',
        comment: 'Нужны дополнительные фотографии товара',
      },
    ],
  },
};

