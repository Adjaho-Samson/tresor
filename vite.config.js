import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    // The Arena preview is served on a dynamic *.e2b.app host.
    allowedHosts: ['.e2b.app'],
  },
});
