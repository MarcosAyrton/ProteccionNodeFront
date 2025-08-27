import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwind()],
  optimizeDeps: {
    exclude: [
      '@tailwindcss/node',
      '@tailwindcss/oxide',
      '@tailwindcss/oxide-linux-x64-gnu',
      '@tailwindcss/oxide-linux-x64-musl',
      'lightningcss',
    ],
  },
  // Helps when SSR is used or when Vite internally evaluates these in Node.
  ssr: {
    noExternal: [
      '@tailwindcss/node',
      '@tailwindcss/oxide',
      'lightningcss',
    ],
  },
});
