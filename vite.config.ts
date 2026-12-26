import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Match the host's directory indexes before Vite falls back to the portal.
const staticPages = new Set([
  '/AMCDM/',
  '/AMCDM/privacy/',
  '/SlopeTrace/',
  '/99-natter-pa-kronan/',
  '/vibe/AMC/',
])

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'public-directory-index',
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          const url = new URL(request.url ?? '/', 'http://localhost')
          if (staticPages.has(url.pathname + '/')) {
            response.writeHead(301, { Location: url.pathname + '/' + url.search })
            response.end()
            return
          }
          if (staticPages.has(url.pathname)) {
            request.url = url.pathname + 'index.html' + url.search
          }
          next()
        })
      },
    },
  ],
})
