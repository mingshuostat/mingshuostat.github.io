// @ts-check
import { defineConfig } from 'astro/config';

// Root user site (mingshuostat.github.io): no `base` prefix.
export default defineConfig({
  site: 'https://mingshuostat.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
