import { defineConfig } from 'vite';

function serveKardex(server) {
  server.middlewares.use((req, _res, next) => {
    if (req.url === '/' || req.url?.startsWith('/?')) {
      req.url = '/kardex.html' + req.url.slice(1);
    }
    next();
  });
}

const local = { host: 'localhost', port: 5176, strictPort: true,
  proxy: { '/drive-auth': { target: 'http://127.0.0.1:5188', changeOrigin: false } },
};

export default defineConfig({
  appType: 'mpa',
  server: local,
  preview: local,
  build: { rollupOptions: { input: 'index.html' } },
  plugins: [{ name: 'kardex-entry', configureServer: serveKardex, configurePreviewServer: serveKardex }],
});
