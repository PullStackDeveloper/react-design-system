import { Pizza } from '@pullstack/ui';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Organisms/Pizza',
  component: Pizza,
  decorators: [
    (Story) => (
      <div style={{ width: 300 }}>
        <Story />
      </div>
    ),
  ],
});

export const Medium = meta.story({
  args: { size: 'M' },
});
