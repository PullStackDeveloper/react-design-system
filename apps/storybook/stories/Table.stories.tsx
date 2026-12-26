import {
  Button,
  Choice,
  Counter,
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
  const [orders, setOrders] = useState(0);

  return (
    <>
      <Table
        top={
          <Header name="Pull’s Pizzeria">
            <IconButton
              icon="reset"
              label="Start again"
              onClick={() => setSize('M')}
            />
            <IconButton
              icon="ticket"
              label={`Your order: ${orders}`}
              badge={orders}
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
      <Counter>
        <Button
          price="$14.00"
          onClick={() => setOrders(orders + 1)}
        >
          Add to the order
        </Button>
      </Counter>
    </>
  );
}

export const TakingOrders = meta.story({
  render: () => <LiveTable />,
});
