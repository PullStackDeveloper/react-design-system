import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  "stories": [
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "storySorts": [
    {
      "order": [
        "Atoms",
        "Molecules",
        "Organisms",
        "Templates",
        "Pages"
      ]
    }
  ],
  "addons": [],
  "framework": "@storybook/react-vite",
  "core": { "disableTelemetry": true }
});
