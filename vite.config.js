import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        whatOspiraDoes: resolve(__dirname, 'what-ospira-does.html'),
        howItWorks: resolve(__dirname, 'how-it-works.html'),
        banquets: resolve(__dirname, 'banquets.html'),
        hotelOwners: resolve(__dirname, 'hotel-owners.html'),
        hotelMarketing: resolve(__dirname, 'hotel-marketing.html'),
        membership: resolve(__dirname, 'membership.html'),
        waysToWork: resolve(__dirname, 'ways-to-work.html'),
        contact: resolve(__dirname, 'contact.html'),
        platform: resolve(__dirname, 'platform.html'),
        about: resolve(__dirname, 'about.html'),
        auditTerms: resolve(__dirname, 'audit-terms.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        terms: resolve(__dirname, 'terms.html'),
        whoItsFor: resolve(__dirname, 'who-its-for.html'),
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
