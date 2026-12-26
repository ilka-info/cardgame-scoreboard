import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // GitHub Pages veröffentlicht dieses Projekt unter einem Repository-Unterpfad.
  base: '/cardgame-scoreboard/',
  plugins: [vue()],
})
