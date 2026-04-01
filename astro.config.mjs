// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isPagesBuild = process.env.GITHUB_ACTIONS === 'true';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://YOUR_GITHUB_USERNAME.github.io',
  base: isPagesBuild && repository ? `/${repository}` : '/',
  vite: {
    plugins: [tailwindcss()]
  }
});