import {
  Choice,
  SIZE_OPTIONS,
  type Size,
} from '@pullstack/ui';
import { useState } from 'react';
import { fn } from 'storybook/test';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Molecules/Choice',
  component: Choice,
});

export const Sizes = meta.story({
  args: {
    label: 'Size',
    options: SIZE_OPTIONS,
    value: 'M',
    onChange: fn(),
  },
});

function SizeChoice() {
  const [size, setSize] = useState<Size>('M');

  return (
    <Choice
      label="Size"
      options={SIZE_OPTIONS}
      value={size}
      onChange={setSize}
    />
  );
}

export const WithState = meta.story({
  render: () => <SizeChoice />,
});
