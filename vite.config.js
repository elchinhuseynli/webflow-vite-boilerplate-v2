import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: 'localhost',
    cors: '*',
    hmr: {
      host: 'localhost',
      protocol: 'ws',
    },
  },
  build: {
    minify: true,
    manifest: true,
    rollupOptions: {
      input: './src/main.js',
      output: {
        format: 'umd',
        entryFileNames: 'main.js',
        assetFileNames: 'main.[ext]',
        esModule: false,
        compact: true,
        globals: {
          jquery: '$',
        },
      },
    },
    cssCodeSplit: false,
  },
});
