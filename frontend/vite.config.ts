import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    cors: true,
  },
  build: {
    // SECURITY: Drop console.log and debugger statements in production builds
    // to prevent information disclosure via browser DevTools
    ...(process.env.NODE_ENV === 'production' && {
      minify: 'esbuild',
    }),
    rollupOptions: {
      output: {
        manualChunks: {
          'pdf-vendor': ['react-pdf', 'pdfjs-dist'],
          'markdown-vendor': ['react-markdown', 'remark-gfm'],
        },
      },
    },
  },
  esbuild: {
    // Drop console and debugger in production to prevent information leakage
    drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
  },
});

