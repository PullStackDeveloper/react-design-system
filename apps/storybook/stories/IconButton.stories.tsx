import { IconButton } from '@pullstack/ui';
import { fn } from 'storybook/test';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Atoms/IconButton',
  component: IconButton,
  args: { onClick: fn() },
});

export const StartAgain = meta.story({
  args: { icon: 'reset', label: 'Start again' },
});

export const YourOrder = meta.story({
  args: {
    icon: 'ticket',
    label: 'Your order: 2',
    badge: 2,
  },
});
