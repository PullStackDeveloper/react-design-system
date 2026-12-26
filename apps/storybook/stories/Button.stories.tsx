import { Button } from '@pullstack/ui';
import { fn } from 'storybook/test';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Atoms/Button',
  component: Button,
  args: { onClick: fn() },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
});

export const AddToTheOrder = meta.story({
  args: {
    children: 'Add to the order',
    price: '$14.00',
  },
});

export const Off = meta.story({
  args: {
    ...AddToTheOrder.input.args,
    disabled: true,
  },
});
