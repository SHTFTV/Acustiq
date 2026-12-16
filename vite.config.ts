import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    // Fixed once per build so the server-rendered pages and the browser agree on which posts are released.
    __ACUSTIQ_BUILD_TIME__: JSON.stringify(Number(process.env.ACUSTIQ_BUILD_TIME || Date.now())),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
