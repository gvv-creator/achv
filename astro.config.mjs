import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.achv.today',
  redirects: {
    '/about': '/how-we-work',
    '/process': '/how-we-work',
    '/eu27': '/services',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
