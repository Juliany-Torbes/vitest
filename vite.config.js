import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import vueDevTools from 'vite-plugin-vue-devtools'
import { defineConfig } from 'vite'

// https://vite.dev/config/
/// <reference types="vitest/config" />
export default defineConfig({
  plugins: [vue(), vueDevTools(), tailwindcss()],
test: {
    environment: 'jsdom',
}
})
