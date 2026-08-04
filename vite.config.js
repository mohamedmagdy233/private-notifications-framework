import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        background: resolve(__dirname, 'src/background/index.js'),
        content: resolve(__dirname, 'src/content/index.js'),
        inject: resolve(__dirname, 'src/inject/index.js'),
        popup: resolve(__dirname, 'src/ui/popup/popup.html'),
        options: resolve(__dirname, 'src/ui/options/options.html'),
        debug: resolve(__dirname, 'src/ui/debug/debug.html')
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    },
    sourcemap: true,
    minify: true
  }
});
