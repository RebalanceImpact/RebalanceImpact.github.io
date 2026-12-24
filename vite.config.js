import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { articles } from './src/data/articleContent.js';
import { siteMetadata, pageMetadata } from './src/config/siteMetadata.js';


const SITE_URL = 'https://www.rebalanceimpact.com';

const coreRoutes = [
  '/',
  // Sustainability
  '/sustainability/',
  '/about-us/',
  '/esg-services/',
  '/data-kpis/',
  '/news-media/',
  '/new-to-esg-reporting/',
  '/rebalance-reporting/',
  // Tax & Accounting (its Data Solutions page is a copy of /data-kpis/, with a canonical link
  // to it, so it stays out of the sitemap)
  '/tax-accounting/',
  '/tax-accounting/services/',
  '/tax-accounting/businesses/',
  '/tax-accounting/freelancers/',
  '/tax-accounting/about-us/',
];

// Article routes come from the data file so new articles are picked up automatically.
// URLs use trailing slashes to match the canonical tags and the prerendered folders.
const articleRoutes = articles.map(article => ({
  path: `/insights/${article.slug}/`,
  lastmod: article.datePublished,
}));

// Emits dist/sitemap.xml. Kept in-house (rather than vite-plugin-sitemap) so URLs
// match the canonical URLs exactly and /404 or duplicate entries never appear.
function sitemapPlugin() {
  return {
    name: 'rebalance-sitemap',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const entries = [
        ...coreRoutes.map(path => ({ path, lastmod: today })),
        ...articleRoutes,
      ];
      const urls = entries
        .map(({ path, lastmod }) => [
          '  <url>',
          `    <loc>${SITE_URL}${path}</loc>`,
          `    <lastmod>${lastmod}</lastmod>`,
          '  </url>',
        ].join('\n'))
        .join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          urls,
          '</urlset>',
          '',
        ].join('\n'),
      });
    },
  };
}

// Addresses that have moved, and the page each one leads to now
const movedPages = {
  // The first version of the site
  'about-us.html': ['/about-us/', pageMetadata.about],
  'data-kpis.html': ['/data-kpis/', pageMetadata.dataKpis],
  'esg-services.html': ['/esg-services/', pageMetadata.esgServices],
  'new-to-esg-reporting.html': ['/new-to-esg-reporting/', pageMetadata.newToEsg],
  'news-media.html': ['/news-media/', pageMetadata.newsMedia],
  'sustainable-reporting.html': ['/rebalance-reporting/', pageMetadata.rebalanceReporting],
  // The Annual Reporting page, now part of RebalanceReporting
  'sustainable-reporting/index.html': ['/rebalance-reporting/', pageMetadata.rebalanceReporting],
};

// GitHub Pages can't redirect, so each old address gets a small page that forwards visitors (keeping
// any #section) and search engines, and shows the new page's title and picture on shared links.
function movedPagesPlugin() {
  const escape = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return {
    name: 'rebalance-moved-pages',
    generateBundle() {
      Object.entries(movedPages).forEach(([fileName, [path, { title, description }]]) => {
        this.emitFile({
          type: 'asset',
          fileName,
          source: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${SITE_URL}${path}" />
    <meta http-equiv="refresh" content="0; url=${path}" />
    <script>
      window.location.replace('${path}' + window.location.search + window.location.hash);
    </script>
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${SITE_URL}${path}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:image" content="${SITE_URL}${siteMetadata.defaultOgImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
  </head>
  <body>
    <p>This page has moved to <a href="${path}">${SITE_URL}${path}</a>.</p>
  </body>
</html>
`,
        });
      });
    },
  };
}

// Asks for the two fonts on every first screen (titles and text) along with the page, instead of
// once the stylesheet has been read
function preloadFontsPlugin() {
  const fonts = ['dm-serif-display-latin-400-normal', 'plus-jakarta-sans-latin-400-normal'];
  return {
    name: 'rebalance-preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        if (!bundle) return []; // the dev server
        return fonts.map(font => {
          const file = Object.keys(bundle).find(name => name.includes(font) && name.endsWith('.woff2'));
          if (!file) throw new Error(`Font to preload not found in the build: ${font}`);
          return {
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' },
            injectTo: 'head',
          };
        });
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    sitemapPlugin(),
    movedPagesPlugin(),
    preloadFontsPlugin(),
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2015',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-ui': ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  // Previews of the built site (vite preview), including any shared through a tunnel, ask search
  // engines not to index them. The live site on GitHub Pages is not served by this.
  preview: {
    headers: { 'X-Robots-Tag': 'noindex, nofollow' },
  },
})
