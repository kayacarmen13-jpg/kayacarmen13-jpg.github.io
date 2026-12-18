import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createReadStream, promises as fs } from 'node:fs';
import path from 'node:path';

const localTracks = new Set([
  'Rammstein - Sonne.mp3',
  "Led Zeppelin - Since I've Been Loving You - Remaster.mp3",
  'Angelo Badalamenti - Twin Peaks Theme - Instrumental.mp3',
  'Morphine - Hanging On A Curtain.mp3',
  'System Of A Down - Toxicity.mp3',
]);

function localMusicOnlyInDevelopment(): Plugin {
  return {
    name: 'local-music-only-in-development',

    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/__local-music/')) return next();

        if (req.method !== 'GET' && req.method !== 'HEAD') {
          res.statusCode = 405;
          return res.end();
        }

        let filename: string;

        try {
          filename = decodeURIComponent(
            req.url.split('?')[0].slice('/__local-music/'.length),
          );
        } catch {
          res.statusCode = 400;
          return res.end();
        }

        if (!localTracks.has(filename)) {
          res.statusCode = 404;
          return res.end('Not found');
        }

        const filePath = path.resolve(server.config.root, 'music', filename);

        try {
          const stat = await fs.stat(filePath);
          const range = req.headers.range;

          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Accept-Ranges', 'bytes');
          res.setHeader('Cache-Control', 'no-store');

          if (range) {
            const match = range.match(/bytes=(\d*)-(\d*)/);

            if (!match) {
              res.statusCode = 416;
              return res.end();
            }

            const start = match[1] ? Number(match[1]) : 0;
            const end = match[2] ? Number(match[2]) : stat.size - 1;

            if (start > end || end >= stat.size) {
              res.statusCode = 416;
              return res.end();
            }

            res.statusCode = 206;
            res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
            res.setHeader('Content-Length', end - start + 1);

            if (req.method === 'HEAD') return res.end();

            return createReadStream(filePath, { start, end }).pipe(res);
          }

          res.setHeader('Content-Length', stat.size);

          if (req.method === 'HEAD') return res.end();

          return createReadStream(filePath).pipe(res);
        } catch {
          res.statusCode = 404;
          return res.end('Not found');
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localMusicOnlyInDevelopment()],
  base: '/',
});
