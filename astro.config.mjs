import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import stopLinks from './src/lib/stop-links.mjs';
import { katexOptions } from './src/lib/katex-options.mjs';

export default defineConfig({
  site: 'https://quantumcomputingcentral.com',
  integrations: [mdx()],
  // External CSS only: Astro hashes just some of the inline <style> blocks it emits, so inlined component styles break the CSP (Astro 7.4.13, #571).
  build: { inlineStylesheets: 'never' },
  // Astro hashes every inline script and style it emits and writes them to a per-page CSP <meta> tag.
  // Header-only rules (frame-ancestors) live in public/_headers. See issue #571.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // style="" attributes (CSS custom properties, bar widths): hashes cannot cover them without 'unsafe-hashes'.
      styleDirective: { resources: [{ resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  markdown: {
    processor: unified({
      // stopLinks: links to stops not written yet go to their tile on The Map.
      remarkPlugins: [remarkMath, stopLinks],
      // MathML only: no KaTeX CSS or fonts, and screen readers can read it.
      rehypePlugins: [[rehypeKatex, katexOptions]],
    }),
  },
});
