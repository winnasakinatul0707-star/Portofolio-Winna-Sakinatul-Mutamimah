import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

interface MediaRecord {
  id: string;
  slotKey: string;
  dataUrl: string;
  caption: string;
  fileName: string;
  uploadedAt: number;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IS_PROD = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT || 3000);
const BASE_PATH = '/Portofolio-Winna-Sakinatul-Mutamimah';

const PUBLIC_MEDIA_DIR = path.resolve(__dirname, 'public', 'portfolio-media');
const PUBLISHED_TS_PATH = path.resolve(__dirname, 'src', 'data', 'publishedMedia.ts');
const DIST_DIR = path.resolve(__dirname, 'dist');

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,96}$/;
const SAFE_SLOT_RE = /^[a-zA-Z0-9_-]{1,64}$/;
const DATA_URL_RE = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB

function ensureMediaDir() {
  if (!fs.existsSync(PUBLIC_MEDIA_DIR)) {
    fs.mkdirSync(PUBLIC_MEDIA_DIR, { recursive: true });
  }
}

function parseRecordFromDiskFile(fileName: string): MediaRecord | null {
  const extMatch = fileName.match(/^([a-zA-Z0-9_-]+)\.(png|jpg|jpeg|webp)$/i);
  if (!extMatch) return null;
  const id = extMatch[1];
  if (!SAFE_ID_RE.test(id)) return null;

  let slotKey = '';
  let uploadedAt = Date.now();
  const portraitMatch = id.match(/^portrait_(\d+)$/);
  if (portraitMatch) {
    slotKey = 'hero_portrait';
    uploadedAt = Number(portraitMatch[1]);
  } else {
    const slotMatch = id.match(/^(.+?)_(\d{10,})(?:_\d+)?$/);
    if (!slotMatch || !SAFE_SLOT_RE.test(slotMatch[1])) return null;
    slotKey = slotMatch[1];
    uploadedAt = Number(slotMatch[2]);
  }

  return {
    id,
    slotKey,
    dataUrl: `/portfolio-media/${fileName}`,
    caption: fileName,
    fileName,
    uploadedAt,
  };
}

function readPublishedManifest(): MediaRecord[] {
  let manifest: MediaRecord[] = [];
  if (fs.existsSync(PUBLISHED_TS_PATH)) {
    try {
      const raw = fs.readFileSync(PUBLISHED_TS_PATH, 'utf-8');
      const match = raw.match(/export const PUBLISHED_MEDIA:\s*StoredMediaItem\[\]\s*=\s*(\[[\s\S]*\]);/);
      if (match) {
        const parsed = JSON.parse(match[1]);
        if (Array.isArray(parsed)) {
          manifest = parsed;
        }
      }
    } catch {
      manifest = [];
    }
  }

  if (!IS_PROD && fs.existsSync(PUBLIC_MEDIA_DIR)) {
    const diskFiles = fs.readdirSync(PUBLIC_MEDIA_DIR).filter((f) => /\.(png|jpg|jpeg|webp)$/i.test(f));
    const diskSet = new Set(diskFiles.map((f) => `/portfolio-media/${f}`));
    let changed = false;

    const validManifest = manifest.filter((item) => {
      if (item.dataUrl.startsWith('/portfolio-media/') && !diskSet.has(item.dataUrl)) {
        changed = true;
        return false;
      }
      return true;
    });

    const knownUrls = new Set(validManifest.map((item) => item.dataUrl));
    for (const fileName of diskFiles) {
      const url = `/portfolio-media/${fileName}`;
      if (!knownUrls.has(url)) {
        const recovered = parseRecordFromDiskFile(fileName);
        if (recovered) {
          validManifest.push(recovered);
          changed = true;
        }
      }
    }

    if (changed) {
      writePublishedManifest(validManifest);
    }
    return validManifest;
  }

  return manifest;
}

function writePublishedManifest(records: MediaRecord[]) {
  const sorted = [...records].sort((a, b) => a.uploadedAt - b.uploadedAt);
  const content =
    `import type { StoredMediaItem } from './mediaStore';\n\n` +
    `// Daftar foto yang sudah tersimpan di proyek (public/portfolio-media/) agar ikut terbawa saat build/deploy.\n` +
    `export const PUBLISHED_MEDIA: StoredMediaItem[] = ${JSON.stringify(sorted, null, 2)};\n`;
  fs.writeFileSync(PUBLISHED_TS_PATH, content, 'utf-8');
}

function verifyImageMagicBytes(ext: string, buf: Buffer): boolean {
  if (buf.length < 12) return false;
  if (ext === 'png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (ext === 'jpg' || ext === 'jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === 'webp') {
    return (
      buf.toString('ascii', 0, 4) === 'RIFF' &&
      buf.toString('ascii', 8, 12) === 'WEBP'
    );
  }
  return false;
}

function resolveConfinedMediaFile(fileName: string): string | null {
  const resolved = path.resolve(PUBLIC_MEDIA_DIR, fileName);
  if (!resolved.startsWith(PUBLIC_MEDIA_DIR + path.sep)) {
    return null;
  }
  return resolved;
}

function saveImageFromPayload(body: unknown): MediaRecord {
  if (!body || typeof body !== 'object') {
    throw new Error('Payload tidak valid.');
  }
  const input = body as Record<string, unknown>;
  const id = typeof input.id === 'string' && SAFE_ID_RE.test(input.id) ? input.id : '';
  const slotKey =
    typeof input.slotKey === 'string' && SAFE_SLOT_RE.test(input.slotKey) ? input.slotKey : '';
  const dataUrl = typeof input.dataUrl === 'string' ? input.dataUrl.trim() : '';
  const caption =
    typeof input.caption === 'string' ? input.caption.slice(0, 240).trim() : '';
  const origFileName =
    typeof input.fileName === 'string' ? input.fileName.slice(0, 120).trim() : 'foto.jpg';
  const uploadedAt =
    typeof input.uploadedAt === 'number' && Number.isFinite(input.uploadedAt)
      ? input.uploadedAt
      : Date.now();

  if (!id || !slotKey) {
    throw new Error('ID atau slotKey foto tidak valid.');
  }

  const dataMatch = dataUrl.match(DATA_URL_RE);
  if (!dataMatch) {
    throw new Error('Format gambar harus JPG, PNG, atau WEBP.');
  }

  const rawExt = dataMatch[1] === 'jpeg' ? 'jpg' : dataMatch[1];
  const buffer = Buffer.from(dataMatch[2], 'base64');
  if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
    throw new Error('Ukuran gambar melebihi batas 10 MB.');
  }
  if (!verifyImageMagicBytes(rawExt, buffer)) {
    throw new Error('Isi file gambar tidak valid.');
  }

  ensureMediaDir();
  const storedFileName = `${id}.${rawExt}`;
  const targetPath = resolveConfinedMediaFile(storedFileName);
  if (!targetPath) {
    throw new Error('Lokasi file tidak diizinkan.');
  }

  fs.writeFileSync(targetPath, buffer);

  return {
    id,
    slotKey,
    dataUrl: `/portfolio-media/${storedFileName}`,
    caption: caption || origFileName,
    fileName: origFileName,
    uploadedAt,
  };
}

function removeMediaFileIfExists(mediaUrl: string) {
  if (!mediaUrl.startsWith('/portfolio-media/')) return;
  const baseName = path.basename(mediaUrl);
  const targetPath = resolveConfinedMediaFile(baseName);
  if (targetPath && fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/media', (_req: Request, res: Response) => {
    const records = readPublishedManifest();
    res.json(records);
  });

  // Mutations are only enabled in Development Studio mode; in production all uploads are locked.
  app.post('/api/media', (req: Request, res: Response) => {
    if (IS_PROD) {
      res.status(403).json({ error: 'Mode publik tidak mengizinkan perubahan foto.' });
      return;
    }
    try {
      const record = saveImageFromPayload(req.body);
      const existing = readPublishedManifest().filter((item) => item.id !== record.id);
      existing.push(record);
      writePublishedManifest(existing);
      res.status(201).json(record);
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Gagal menyimpan foto.' });
    }
  });

  app.post('/api/media/replace', (req: Request, res: Response) => {
    if (IS_PROD) {
      res.status(403).json({ error: 'Mode publik tidak mengizinkan perubahan foto.' });
      return;
    }
    try {
      const record = saveImageFromPayload(req.body);
      const current = readPublishedManifest();
      for (const old of current) {
        if (old.slotKey === record.slotKey && old.id !== record.id) {
          removeMediaFileIfExists(old.dataUrl);
        }
      }
      const next = current.filter((item) => item.slotKey !== record.slotKey);
      next.push(record);
      writePublishedManifest(next);
      res.status(201).json(record);
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Gagal mengganti foto.' });
    }
  });

  app.delete('/api/media/slot/:slotKey', (req: Request, res: Response) => {
    if (IS_PROD) {
      res.status(403).json({ error: 'Mode publik tidak mengizinkan penghapusan foto.' });
      return;
    }
    const slotParam = Array.isArray(req.params.slotKey) ? req.params.slotKey[0] : req.params.slotKey;
    if (!slotParam || !SAFE_SLOT_RE.test(slotParam)) {
      res.status(400).json({ error: 'Slot foto tidak valid.' });
      return;
    }
    const current = readPublishedManifest();
    for (const item of current) {
      if (item.slotKey === slotParam) {
        removeMediaFileIfExists(item.dataUrl);
      }
    }
    const next = current.filter((item) => item.slotKey !== slotParam);
    writePublishedManifest(next);
    res.json({ ok: true });
  });

  app.delete('/api/media/:id', (req: Request, res: Response) => {
    if (IS_PROD) {
      res.status(403).json({ error: 'Mode publik tidak mengizinkan penghapusan foto.' });
      return;
    }
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!idParam || !SAFE_ID_RE.test(idParam)) {
      res.status(400).json({ error: 'ID foto tidak valid.' });
      return;
    }
    const current = readPublishedManifest();
    const target = current.find((item) => item.id === idParam);
    if (target) {
      removeMediaFileIfExists(target.dataUrl);
    }
    const next = current.filter((item) => item.id !== idParam);
    writePublishedManifest(next);
    res.json({ ok: true });
  });

  app.delete('/api/media', (_req: Request, res: Response) => {
    if (IS_PROD) {
      res.status(403).json({ error: 'Mode publik tidak mengizinkan penghapusan foto.' });
      return;
    }
    const current = readPublishedManifest();
    for (const item of current) {
      removeMediaFileIfExists(item.dataUrl);
    }
    writePublishedManifest([]);
    res.json({ ok: true });
  });

  if (IS_PROD) {
    app.use(`${BASE_PATH}/portfolio-media`, express.static(PUBLIC_MEDIA_DIR));
    app.use('/portfolio-media', express.static(PUBLIC_MEDIA_DIR));
    app.use(BASE_PATH, express.static(DIST_DIR));
    app.use(express.static(DIST_DIR));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  } else {
    ensureMediaDir();
    readPublishedManifest();
    app.use(`${BASE_PATH}/portfolio-media`, express.static(PUBLIC_MEDIA_DIR));
    app.use('/portfolio-media', express.static(PUBLIC_MEDIA_DIR));
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
