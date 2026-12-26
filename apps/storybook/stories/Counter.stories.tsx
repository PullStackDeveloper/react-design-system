import { Button, Counter } from '@pullstack/ui';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Organisms/Counter',
  component: Counter,
  parameters: { layout: 'fullscreen' },
  globals: {
    viewport: { value: 'mobile2', isRotated: false },
  },
});

export const WithButton = meta.story({
  args: {
    children: (
      <Button price="$14.00">Add to the order</Button>
    ),
  },
});
