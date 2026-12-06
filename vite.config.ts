import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Configured for a GitHub user root site: https://<username>.github.io/
// If you later deploy to a project subpath instead, change `base` to "/<repo-name>/".
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
});
