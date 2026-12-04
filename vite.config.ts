import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('commonjsHelpers')) {
            return 'vendor-react';
          }
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('recharts') || id.includes('d3-') || id.includes('victory-vendor')) {
            return 'admin-charts';
          }
          if (id.includes('@tanstack/react-table')) {
            return 'admin-table';
          }
          if (id.includes('@dnd-kit')) {
            return 'admin-dnd';
          }
          if (id.includes('html-to-image') || id.includes('qrcode.react')) {
            return 'admin-invoice';
          }
          if (id.includes('@supabase/')) {
            return 'vendor-supabase';
          }
          if (id.includes('@tanstack/react-query')) {
            return 'vendor-query';
          }
          if (
            id.includes('/react/') ||
            id.includes('/react-dom/') ||
            id.includes('/react-router') ||
            id.includes('/clsx/')
          ) {
            return 'vendor-react';
          }
          return undefined;
        },
      },
    },
  },
});
