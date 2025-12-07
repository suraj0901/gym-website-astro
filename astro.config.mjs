import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  adapter: netlify(),
  integrations: [react()],
//   site: 'https://your-gym-site.netlify.app',
});