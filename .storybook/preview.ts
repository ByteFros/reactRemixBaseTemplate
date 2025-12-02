import type { Preview } from '@storybook/react-vite';
import { HeroUIProvider } from "@heroui/react";
import React from 'react';
import "../app/app.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1a202c" },
        { name: "gray", value: "#f7fafc" },
      ],
    },
    a11y: {
      test: 'todo'
    }
  },
  decorators: [
    (Story) => (
      React.createElement(HeroUIProvider, null,
        React.createElement('div', { className: 'p-4' },
          React.createElement(Story)
        )
      )
    ),
  ],
};

export default preview;