import { definePreview } from '@storybook/react-vite'
import '@pullstack/ui/tokens.css';
import '@pullstack/ui/fonts.css';
import '@pullstack/ui/page.css';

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
