import { Choice, SIZE_OPTIONS } from '@pullstack/ui';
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
