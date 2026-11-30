import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Writes precache.json: every file the build makes, plus the public ones, so
// the offline worker (public/sw.js) can save the whole app on first visit.
// The version changes whenever the list does, which tells phones to update.
const precacheList = () => ({
  name: 'precache-list',
  apply: 'build',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter((f) => !f.endsWith('.map') && f !== 'index.html').sort()
    files.push('manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'wine-icon.svg')
    let h = 0
    for (const ch of files.join('|')) h = (h * 31 + ch.charCodeAt(0)) | 0
    this.emitFile({ type: 'asset', fileName: 'precache.json', source: JSON.stringify({ version: (h >>> 0).toString(36), files }) })
  }
})

export default defineConfig({
  plugins: [react(), precacheList()],
  base: '/terroir-study/',
})
