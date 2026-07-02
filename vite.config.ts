import { defineConfig } from 'vite'

// Relative base for builds so the site works when served from a subpath
// (GitHub Pages project site at /codequicker/); root base for the dev server.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
}))
