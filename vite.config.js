import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { readFileSync } from 'node:fs'

// Writes precache.json: every file the build makes, plus the public ones, so
// the offline worker can save the whole app on first visit. It also writes
// the worker itself (from sw/sw.js) stamped with the build's version: a
// browser only installs a new worker when the worker file changes, so the
// stamp is what makes each deploy reach phones that have the app saved.
const precacheList = () => ({
  name: 'precache-list',
  apply: 'build',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter((f) => !f.endsWith('.map') && f !== 'index.html').sort()
    files.push('manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'wine-icon.svg')
    let h = 0
    for (const ch of files.join('|')) h = (h * 31 + ch.charCodeAt(0)) | 0
    const version = (h >>> 0).toString(36)
    this.emitFile({ type: 'asset', fileName: 'precache.json', source: JSON.stringify({ version, files }) })
    const worker = readFileSync(new URL('./sw/sw.js', import.meta.url), 'utf8')
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: `// Build ${version}\n` + worker })
  }
})

export default defineConfig({
  plugins: [react(), precacheList()],
  base: '/terroir-study/',
})
