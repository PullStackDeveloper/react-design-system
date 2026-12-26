import {
  Choice,
  Header,
  IconButton,
  Pizza,
  SIZE_OPTIONS,
  Table,
  type Size,
} from '@pullstack/ui';
import { useState } from 'react';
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

function LiveTable() {
  const [size, setSize] = useState<Size>('M');

  return (
    <Table
      top={
        <Header name="Pull’s Pizzeria">
          <IconButton
            icon="reset"
            label="Start again"
            onClick={() => setSize('M')}
          />
        </Header>
      }
      below={
        <Choice
          label="Size"
          options={SIZE_OPTIONS}
          value={size}
          onChange={setSize}
        />
      }
    >
      <Pizza size={size} />
    </Table>
  );
}

export const ThreeSizes = meta.story({
  render: () => <LiveTable />,
});
