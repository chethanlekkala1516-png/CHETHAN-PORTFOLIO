import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Manual chunking keeps the initial bundle small: three.js / gsap / motion
// are split out, and the 3D hero scene itself is lazy-loaded at runtime.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three-vendor';
          if (id.includes('node_modules/gsap')) return 'gsap-vendor';
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
            return 'motion-vendor';
          }
          if (id.includes('node_modules')) return 'vendor';
          return undefined;
        },
      },
    },
  },
});
