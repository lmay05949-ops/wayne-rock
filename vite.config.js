import { defineConfig } from 'vite'

// GitHub Pages serves this repository from https://lmay05949-ops.github.io/wayne-rock/,
// so every URL in the build stays relative to the directory the site is served from.
export default defineConfig({
  base: './'
})
