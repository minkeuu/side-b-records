import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  server: {
    port: 5174,
    host: true,
    // Windows: native FS watch crashes (EBUSY) on atomic tmp-file writes from editors
    watch: { usePolling: true, interval: 400 },
  },
});
