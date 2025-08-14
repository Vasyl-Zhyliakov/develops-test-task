import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';

const noop = () => {};

const meta = {
  title: 'Feedback/Toast',
  component: Toast,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['success', 'error', 'info', 'warning'],
    },
    message: { control: 'text' },
    duration: { control: { type: 'number', min: 500, max: 10000, step: 500 } },
  },
  args: {
    id: '1',
    onClose: noop,
    message: 'This is a toast message',
    type: 'info',
    duration: 3000,
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Success: Story = {
  args: {
    id: '2',
    type: 'success',
    message: 'Success message!',
    duration: 3000,
  },
};

export const Error: Story = {
  args: {
    id: '3',
    type: 'error',
    message: 'Error message!',
    duration: 4000,
  },
};

export const Info: Story = {
  args: {
    id: '4',
    type: 'info',
    message: 'Info message!',
    duration: 3500,
  },
};

export const Warning: Story = {
  args: {
    id: '5',
    type: 'warning',
    message: 'Warning message!',
    duration: 4500,
  },
};
