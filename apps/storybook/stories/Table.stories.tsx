import { Pizza, Table } from '@pullstack/ui';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Organisms/Table',
  component: Table,
  parameters: { layout: 'fullscreen' },
  globals: {
    viewport: { value: 'mobile2', isRotated: false },
  },
});

export const WithPizza = meta.story({
  args: { children: <Pizza size="M" /> },
});
