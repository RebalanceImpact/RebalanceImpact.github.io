import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { articles } from './src/data/articleContent.js';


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

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    sitemapPlugin(),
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
