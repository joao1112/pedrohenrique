import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// "arquivo" gera um único HTML que abre com dois cliques. "previa" é igual, mas
// sem os players: serve para páginas que bloqueiam o Instagram.
export default defineConfig(({ mode }) => ({
  base: './',
  define: { 'import.meta.env.VITE_EMBEDS': JSON.stringify(mode === 'previa' ? 'false' : 'true') },
  plugins: mode === 'previa' || mode === 'arquivo' ? [react(), viteSingleFile()] : [react()],
  build: { outDir: mode === 'production' ? 'dist' : `dist-${mode}` },
}))
