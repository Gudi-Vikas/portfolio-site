import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { prerenderDist } from './scripts/prerender.mjs'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

function seoPrerenderPlugin() {
  let outDir = 'dist'
  let rootDir = projectRoot

  return {
    name: 'seo-prerender',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
      rootDir = config.root
    },
    closeBundle() {
      prerenderDist(path.resolve(rootDir, outDir))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPrerenderPlugin()],
})
