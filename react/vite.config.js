import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from '@svgr/rollup';

// https://vite.dev/config/
export default defineConfig({
  plugins:[
            react(), 
            svgr()
          ],
  server: {
    host: '0.0.0.0', 
    port: 5173,
    proxy: {
      '/data': { // Modificado de '/dados' para '/data'
        target: 'http://localhost:3000', // URL do seu servidor JSON
        changeOrigin: true, // Habilita a alteração de origem
        rewrite: (path) => path.replace(/^\/data/, '/data'), // Reescreve a URL corretamente para a pasta 'data'
        
      },
      
    },
  }
})


// server: {
//   host: true, // Permite conexões externas
//   port: 5173,  // Porta padrão ou a que você preferir
// }



