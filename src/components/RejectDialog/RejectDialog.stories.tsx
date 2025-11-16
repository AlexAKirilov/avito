import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import RejectDialog from './RejectDialog';

const meta: Meta<typeof RejectDialog> = {
  title: 'Components/RejectDialog',
  component: RejectDialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof RejectDialog>;

const RejectDialogWrapper = (args: any) => {
  const [open, setOpen] = useState(true);
  const [reason, setReason] = useState(args.reason || '');
  const [comment, setComment] = useState(args.comment || '');

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Dialog</button>
      <RejectDialog
        {...args}
        open={open}
        reason={reason}
        comment={comment}
        onClose={() => setOpen(false)}
        onReasonChange={setReason}
        onCommentChange={setComment}
        onSubmit={() => {
          console.log('Submitted:', { reason, comment });
          setOpen(false);
        }}
      />
    </>
  );
};

export const Default: Story = {
  render: (args) => <RejectDialogWrapper {...args} />,
  args: {
    title: 'Отклонение',
  },
};

export const WithReason: Story = {
  render: (args) => <RejectDialogWrapper {...args} />,
  args: {
    title: 'Отклонение',
    reason: 'Некорректное описание',
  },
};

export const WithOtherReason: Story = {
  render: (args) => <RejectDialogWrapper {...args} />,
  args: {
    title: 'Отклонение',
    reason: 'Другое',
    comment: 'Товар не соответствует описанию',
  },
};

