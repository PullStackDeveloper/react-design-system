import { definePreview } from '@storybook/react-vite'

export default definePreview({
  addons: [],
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
