import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Bundle styled-components into the prerender build: Node's ESM loader
  // doesn't pick up its CommonJS default export
  ssr: {noExternal: ['styled-components']},
})
