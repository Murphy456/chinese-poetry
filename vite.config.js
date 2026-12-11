import { defineConfig } from 'vite';
import path from 'node:path';
export default defineConfig({
  build: { rolldownOptions: { input: {
    home: path.resolve('site/index.html'),
    naming: path.resolve('site/naming/index.html'),
    feihua: path.resolve('site/feihua/index.html'),
    about: path.resolve('site/about/index.html'),
  } } },
});
