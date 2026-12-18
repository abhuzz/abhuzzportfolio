import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run build` runs two builds: the browser app into dist/, then a server
// build of src/entry-server.tsx into dist-ssr/, which scripts/prerender.mjs
// uses to write the HTML for every page.
// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: '/',
  build: {
    outDir: isSsrBuild ? 'dist-ssr' : 'dist',
    copyPublicDir: !isSsrBuild,
  },
}))
