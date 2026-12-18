import { copyFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { PAGES } from './src/app/pages'

// GitHub Pages serves static files only. Writing dist/<page>/index.html for
// every page makes a link such as /projects load the app directly (status 200)
// instead of falling through to the shared 404 page.
const pageFolders = (): Plugin => ({
  name: 'page-folders',
  apply: 'build',
  async closeBundle() {
    const outDir = 'dist'
    for (const { path } of PAGES) {
      if (path === '/') continue
      const dir = join(outDir, path)
      await mkdir(dir, { recursive: true })
      await copyFile(join(outDir, 'index.html'), join(dir, 'index.html'))
    }
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageFolders()],
  base: '/',
  build: {
    outDir: 'dist',
  }
})
