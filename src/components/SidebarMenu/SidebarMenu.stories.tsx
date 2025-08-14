import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { SidebarMenu } from './SidebarMenu';
import type { SidebarItem } from '../../types/sidebarMenu';

const oneLevelItems: SidebarItem[] = [
  { id: '1', name: 'Home' },
  { id: '2', name: 'About' },
  { id: '3', name: 'Contact' },
];

const twoLevelItems: SidebarItem[] = [
  { id: '1', name: 'Home' },
  {
    id: '2',
    name: 'Products',
    subItems: [
      { id: '2-1', name: 'Shoes' },
      { id: '2-2', name: 'Shirts' },
    ],
  },
  { id: '3', name: 'About' },
  {
    id: '4',
    name: 'Contact',
    subItems: [
      { id: '4-1', name: 'Email' },
      { id: '4-2', name: 'Phone' },
    ],
  },
];

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    isOpen: { control: 'boolean' },
    onClose: { action: 'closed' },
    items: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const OneLevel: Story = {
  args: {
    items: oneLevelItems,
    isOpen: true,
    onClose: fn(),
  },
};

export const TwoLevels: Story = {
  args: {
    items: twoLevelItems,
    isOpen: true,
    onClose: fn(),
  },
};

export const WithOpenSubmenus: Story = {
  render: (args) => {
    const [open, setOpen] = React.useState(args.isOpen);
    return (
      <>
        <button onClick={() => setOpen(true)}>Open Sidebar</button>
        <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    items: twoLevelItems,
    isOpen: false,
    onClose: fn(),
  },
};
