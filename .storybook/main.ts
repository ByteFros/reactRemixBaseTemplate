import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config: StorybookConfig = {
  stories: [
    "../app/shared/ui/**/*.stories.@(js|jsx|ts|tsx)",
    "../stories/**/*.stories.@(js|jsx|ts|tsx)"
  ],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-onboarding"
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {
      builder: {
        viteConfigPath: path.resolve(__dirname, './vite.config.ts'),
      },
    },
  },
  docs: {
    autodocs: "tag",
  },
  viteFinal: async (config) => {
    // Remove React Router plugin if present (causes conflicts)
    if (config.plugins) {
      config.plugins = config.plugins.filter(
        (plugin) => {
          if (!plugin || typeof plugin !== 'object') return true;
          if (!('name' in plugin)) return true;
          return plugin.name !== 'react-router';
        }
      );
    }

    // Only merge resolve config, don't add duplicate React plugin
    return mergeConfig(config, {
      resolve: {
        alias: {
          "~": path.resolve(__dirname, "../app"),
          "@": path.resolve(__dirname, "../app"),
        },
      },
      optimizeDeps: {
        include: ['@heroui/react', 'framer-motion'],
      },
    });
  },
};

export default config;