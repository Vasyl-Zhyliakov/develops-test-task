import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'password', 'number'] },
    clearable: { control: 'boolean' },
    placeholder: { control: 'text' },
    onChange: { action: 'changed' },
  },
  args: {
    value: '',
    onChange: fn(),
    placeholder: 'Введіть значення',
    clearable: false,
    type: 'text',
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  args: {
    type: 'text',
    placeholder: 'Текстове поле',
  },
};

export const TextClearable: Story = {
  args: {
    type: 'text',
    clearable: true,
    placeholder: 'Текст з можливістю очистки',
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Введіть пароль',
  },
};

export const Number: Story = {
  args: {
    type: 'number',
    placeholder: 'Введіть число',
  },
};

export const NumberClearable: Story = {
  args: {
    type: 'number',
    clearable: true,
    placeholder: 'Число з можливістю очистки',
  },
};
