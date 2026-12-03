import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do Vite.
// Não definimos "base" aqui: o caminho correto (subcaminho do GitHub Pages)
// é passado pelo sistema de publicação na hora do build.
export default defineConfig({
  plugins: [react()],
  test: {
    // A lógica do jogo é pura, então o ambiente node é suficiente
    environment: 'node',
  },
});
