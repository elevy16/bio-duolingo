import react from '@vitejs/plugin-react'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'

/** Tell the service worker which built files to keep for offline use. */
const offline = (): Plugin => ({
  name: 'offline',
  apply: 'build',
  closeBundle() {
    const files = readdirSync('dist', { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile() && f.name !== 'sw.js')
      .map((f) => './' + `${f.parentPath}/${f.name}`.replace(/^.*?dist\//, ''))
    const sw = readFileSync('dist/sw.js', 'utf8')
    writeFileSync('dist/sw.js', sw.replace('__VERSION__', String(Date.now())).replace('__FILES__', JSON.stringify(files)))
  },
})

export default defineConfig({ base: './', plugins: [react(), offline()] })
