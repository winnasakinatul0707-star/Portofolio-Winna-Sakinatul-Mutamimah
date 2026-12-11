import { PUBLISHED_MEDIA } from './publishedMedia';

export interface StoredMediaItem {
  id: string;
  slotKey: string;
  dataUrl: string;
  caption: string;
  fileName: string;
  uploadedAt: number;
}

export const withBaseUrl = (path: string): string => {
  if (!path) return path;
  if (/^(data:|blob:|https?:\/\/|\/\/)/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (normalizedBase !== '/' && normalizedBase !== './' && path.startsWith(normalizedBase)) {
    return path;
  }
  const cleanPath = path.replace(/^\/+/, '');
  if (normalizedBase === '/' || normalizedBase === './') {
    return cleanPath;
  }
  return `${normalizedBase}${cleanPath}`;
};

const DB_NAME = 'winna_portfolio_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'media_items';

function openLegacyIndexedDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB tidak tersedia.'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('slotKey', 'slotKey', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readLegacyIndexedDb(): Promise<StoredMediaItem[]> {
  try {
    const db = await openLegacyIndexedDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as StoredMediaItem[]) || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

async function clearLegacyIndexedDb(): Promise<void> {
  try {
    const db = await openLegacyIndexedDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

let legacySynced = false;

export function getInitialMedia(): StoredMediaItem[] {
  return [...PUBLISHED_MEDIA].sort((a, b) => a.uploadedAt - b.uploadedAt);
}

export async function getAllMedia(): Promise<StoredMediaItem[]> {
  // In published production build, always serve baked static media manifest (read-only).
  if (import.meta.env.PROD) {
    return getInitialMedia();
  }

  try {
    const res = await fetch('/api/media');
    if (!res.ok) throw new Error('Gagal memuat daftar foto.');
    let items = (await res.json()) as StoredMediaItem[];

    // Migrate any pre-existing browser-local IndexedDB uploads into project files once
    if (!legacySynced) {
      legacySynced = true;
      const legacy = await readLegacyIndexedDb();
      if (legacy.length > 0) {
        const existingIds = new Set(items.map((i) => i.id));
        let migratedAny = false;
        for (const item of legacy) {
          if (!existingIds.has(item.id) && item.dataUrl?.startsWith('data:image/')) {
            const postRes = await fetch('/api/media', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(item),
            });
            if (postRes.ok) migratedAny = true;
          }
        }
        await clearLegacyIndexedDb();
        if (migratedAny) {
          const refreshed = await fetch('/api/media');
          if (refreshed.ok) {
            items = (await refreshed.json()) as StoredMediaItem[];
          }
        }
      }
    }

    items.sort((a, b) => a.uploadedAt - b.uploadedAt);
    return items;
  } catch {
    return [...PUBLISHED_MEDIA].sort((a, b) => a.uploadedAt - b.uploadedAt);
  }
}

export async function saveMediaItem(item: StoredMediaItem): Promise<void> {
  if (import.meta.env.PROD) return;
  const res = await fetch('/api/media', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || 'Gagal menyimpan foto ke server.');
  }
}

export async function deleteMediaItem(id: string): Promise<void> {
  if (import.meta.env.PROD) return;
  const res = await fetch(`/api/media/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    throw new Error('Gagal menghapus foto.');
  }
}

export async function deleteSlotMedia(slotKey: string): Promise<void> {
  if (import.meta.env.PROD) return;
  const res = await fetch(`/api/media/slot/${encodeURIComponent(slotKey)}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    throw new Error('Gagal menghapus foto pada slot ini.');
  }
}

export async function replaceSlotSingleMedia(item: StoredMediaItem): Promise<void> {
  if (import.meta.env.PROD) return;
  const res = await fetch('/api/media/replace', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || 'Gagal mengganti foto.');
  }
}

export async function clearAllMedia(): Promise<void> {
  if (import.meta.env.PROD) return;
  const res = await fetch('/api/media', { method: 'DELETE' });
  if (!res.ok) {
    throw new Error('Gagal mereset foto.');
  }
}

export async function importMediaBundle(items: StoredMediaItem[]): Promise<void> {
  if (import.meta.env.PROD) return;
  for (const item of items) {
    if (item.id && item.slotKey && item.dataUrl?.startsWith('data:image/')) {
      await saveMediaItem(item);
    }
  }
}

export function compressImageFile(file: File, maxDimension = 1600, quality = 0.86): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputMime, quality));
      };
      img.onerror = () => reject(new Error('Gagal memproses file gambar.'));
      img.src = result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file.'));
    reader.readAsDataURL(file);
  });
}
