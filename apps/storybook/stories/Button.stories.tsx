import { Button } from '@pullstack/ui';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Atoms/Button',
  component: Button,
});

export const AddToTheOrder = meta.story({
  args: { children: 'Add to the order' },
});
