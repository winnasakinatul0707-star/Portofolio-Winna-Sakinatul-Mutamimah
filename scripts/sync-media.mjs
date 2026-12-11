import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_MEDIA_DIR = path.join(ROOT_DIR, 'public', 'portfolio-media');
const PUBLISHED_TS_PATH = path.join(ROOT_DIR, 'src', 'data', 'publishedMedia.ts');

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,96}$/;
const SAFE_SLOT_RE = /^[a-zA-Z0-9_-]{1,64}$/;
const IMAGE_EXT_RE = /\.(png|jpg|jpeg|webp)$/i;

function parseRecordFromDiskFile(fileName) {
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

function syncMediaManifest() {
  if (!fs.existsSync(PUBLIC_MEDIA_DIR)) {
    return;
  }

  let existingRaw = '';
  let manifest = [];

  if (fs.existsSync(PUBLISHED_TS_PATH)) {
    existingRaw = fs.readFileSync(PUBLISHED_TS_PATH, 'utf-8');
    try {
      const match = existingRaw.match(
        /export const PUBLISHED_MEDIA:\s*StoredMediaItem\[\]\s*=\s*(\[[\s\S]*\]);/
      );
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

  const diskFiles = fs
    .readdirSync(PUBLIC_MEDIA_DIR)
    .filter((f) => IMAGE_EXT_RE.test(f));
  const diskSet = new Set(diskFiles.map((f) => `/portfolio-media/${f}`));

  const validManifest = manifest.filter((item) => {
    if (
      typeof item?.dataUrl === 'string' &&
      item.dataUrl.startsWith('/portfolio-media/') &&
      !diskSet.has(item.dataUrl)
    ) {
      return false;
    }
    return Boolean(item?.id && item?.slotKey && item?.dataUrl);
  });

  const knownUrls = new Set(validManifest.map((item) => item.dataUrl));
  for (const fileName of diskFiles) {
    const url = `/portfolio-media/${fileName}`;
    if (!knownUrls.has(url)) {
      const recovered = parseRecordFromDiskFile(fileName);
      if (recovered) {
        validManifest.push(recovered);
        knownUrls.add(url);
      }
    }
  }

  const sorted = [...validManifest].sort((a, b) => a.uploadedAt - b.uploadedAt);
  const nextContent =
    `import type { StoredMediaItem } from './mediaStore';\n\n` +
    `// Daftar foto yang sudah tersimpan di proyek (public/portfolio-media/) agar ikut terbawa saat build/deploy.\n` +
    `export const PUBLISHED_MEDIA: StoredMediaItem[] = ${JSON.stringify(sorted, null, 2)};\n`;

  if (nextContent !== existingRaw) {
    fs.writeFileSync(PUBLISHED_TS_PATH, nextContent, 'utf-8');
    console.log(`[sync-media] Updated src/data/publishedMedia.ts (${sorted.length} photos).`);
  }
}

syncMediaManifest();
