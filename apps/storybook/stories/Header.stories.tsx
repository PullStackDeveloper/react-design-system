import { Header, IconButton } from '@pullstack/ui';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Organisms/Header',
  component: Header,
  decorators: [
    (Story) => (
      <div style={{ width: 382 }}>
        <Story />
      </div>
    ),
  ],
});

export const Pizzeria = meta.story({
  args: {
    name: 'Pull’s Pizzeria',
    children: (
      <>
        <IconButton
          icon="reset"
          label="Start again"
        />
        <IconButton
          icon="ticket"
          label="Your order: 2"
          badge={2}
        />
      </>
    ),
  },
});
