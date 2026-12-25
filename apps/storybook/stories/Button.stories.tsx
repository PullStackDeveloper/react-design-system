import { Button } from '@pullstack/ui';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Atoms/Button',
  component: Button,
});

export const Primary = meta.story({
  args: { children: 'Save changes' },
});
