import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Делает dev-сервер доступным через VPN и с другого устройства в сети.
    host: '0.0.0.0',
    strictPort: true,
    // VPN может подменять Host-заголовок. Эта настройка действует только локально.
    allowedHosts: true,
  },
})
