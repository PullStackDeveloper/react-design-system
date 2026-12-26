import { Icon } from '@pullstack/ui';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Atoms/Icon',
  component: Icon,
});

export const Reset = meta.story({
  args: { name: 'reset' },
});

export const Ticket = meta.story({
  args: { name: 'ticket' },
});
