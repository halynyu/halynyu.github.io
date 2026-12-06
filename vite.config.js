import { defineConfig } from 'vite';
export default defineConfig({
  base: '/',
  esbuild: { jsx: 'automatic' },
  build: {
    rollupOptions: {
      output: {
        assetFileNames(asset) {
          const source = asset.originalFileNames?.find(path => path.startsWith('src/assets/'));
          if (source && /\.(png|jpe?g|webp|svg)$/i.test(source)) {
            return 'media/' + source.slice('src/assets/'.length);
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
