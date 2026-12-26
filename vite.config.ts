import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'

// Match the host's directory indexes before Vite falls back to the portal.
const staticPages = new Set([
  '/AMCDM/',
  '/AMCDM/privacy/',
  '/SlopeTrace/',
  '/99-natter-pa-kronan/',
  '/vibe/AMC/',
])

function serveProjectPages(server: ViteDevServer | PreviewServer) {
  server.middlewares.use((request, response, next) => {
    const url = new URL(request.url ?? '/', 'http://localhost')
    // Keep retired package URLs out of the SPA fallback, just like public/.htaccess.
    const retired = /^\/(?:SlopeTrace|AMCDM)\/(?:.*\.(?:apk|aab|zip)|INSTALL\.txt)(?:\/.*)?$/i
    if (retired.test(url.pathname)) {
      response.writeHead(410).end()
      return
    }
    if (staticPages.has(url.pathname + '/')) {
      response.writeHead(301, { Location: url.pathname + '/' + url.search }).end()
      return
    }
    if (staticPages.has(url.pathname)) {
      request.url = url.pathname + 'index.html' + url.search
    }
    next()
  })
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'public-directory-index',
      configureServer: serveProjectPages,
      configurePreviewServer: serveProjectPages,
    },
  ],
})
