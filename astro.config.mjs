import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.asquaretechnologies.ae',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
