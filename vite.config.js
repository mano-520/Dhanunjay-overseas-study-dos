import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 3000,
    open: true
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        mbbs: resolve(__dirname, 'mbbs.html'),
        services: resolve(__dirname, 'services.html'),
        destinations: resolve(__dirname, 'destinations.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
});
