import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The share image: the agent draws public/og.svg (1200×630); this turns it into og.png, which
// social sites need – at build time into dist/, and on request in the preview. An og.png the app
// brings itself wins. Drawing a PNG by hand cost the agent many steps; this is one fast render.
function shareImage() {
  const svg = 'public/og.svg';
  const wanted = () => existsSync(svg) && !existsSync('public/og.png');
  const render = async () => {
    const { Resvg } = await import('@resvg/resvg-js');
    return new Resvg(readFileSync(svg), { fitTo: { mode: 'width', value: 1200 }, font: { loadSystemFonts: true } }).render().asPng();
  };
  return {
    name: 'share-image',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!/\/og\.png(\?|$)/.test(req.url || '') || !wanted()) return next();
        try {
          const png = await render();
          res.setHeader('Content-Type', 'image/png');
          res.end(png);
        } catch {
          next();
        }
      });
    },
    async generateBundle() {
      if (!wanted()) return;
      try {
        this.emitFile({ type: 'asset', fileName: 'og.png', source: await render() });
      } catch (error) {
        this.warn(`og.png was not made from og.svg: ${error.message}`);
      }
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), ...(isSsrBuild ? [] : [shareImage()])],
  // The server's copy of the screens carries what it needs (React) in one file.
  ssr: { noExternal: true },
  build: isSsrBuild ? { copyPublicDir: false } : {},
}));
