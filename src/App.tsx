/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './sections/Navbar';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { CredentialsSection } from './sections/CredentialsSection';
import { ContactSection } from './sections/ContactSection';
import { LightboxModal, LightboxPayload } from './sections/LightboxModal';
import { PhotoStudioBanner } from './sections/PhotoStudioBanner';
import { PROFILE } from './data/winnaPortfolioData';
import {
  clearAllMedia,
  compressImageFile,
  deleteMediaItem,
  getAllMedia,
  importMediaBundle,
  replaceSlotSingleMedia,
  saveMediaItem,
  StoredMediaItem,
} from './data/mediaStore';

export default function App() {
  const [mediaItems, setMediaItems] = useState<StoredMediaItem[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const refreshMedia = async () => {
    const items = await getAllMedia();
    setMediaItems(items);
  };

  useEffect(() => {
    refreshMedia();
  }, []);

  const portraitMedia = mediaItems.find((item) => item.slotKey === 'hero_portrait');

  const handleUploadPortrait = async (file: File) => {
    try {
      const dataUrl = await compressImageFile(file, 1400, 0.88);
      await replaceSlotSingleMedia({
        id: `portrait_${Date.now()}`,
        slotKey: 'hero_portrait',
        dataUrl,
        caption: PROFILE.name,
        fileName: file.name,
        uploadedAt: Date.now(),
      });
      await refreshMedia();
      showToast('Foto profil berhasil dipasang dan disimpan.');
    } catch {
      showToast('Gagal memproses foto. Pastikan format gambar valid (JPG/PNG/WEBP).');
    }
  };

  const handleUploadSlotFiles = async (
    slotKey: string,
    files: FileList,
    defaultCaption?: string
  ) => {
    try {
      const fileArray = Array.from(files);
      for (let i = 0; i < fileArray.length; i++) {
        const file = fileArray[i];
        const dataUrl = await compressImageFile(file, 1600, 0.85);
        await saveMediaItem({
          id: `${slotKey}_${Date.now()}_${i}`,
          slotKey,
          dataUrl,
          caption: defaultCaption || file.name,
          fileName: file.name,
          uploadedAt: Date.now() + i,
        });
      }
      await refreshMedia();
      showToast(`${fileArray.length} foto bukti berhasil diunggah.`);
    } catch {
      showToast('Gagal mengunggah beberapa foto. Coba gunakan file JPG/PNG.');
    }
  };

  const handleReplaceSlotFile = async (
    slotKey: string,
    file: File,
    defaultCaption?: string
  ) => {
    try {
      const dataUrl = await compressImageFile(file, 1600, 0.85);
      await replaceSlotSingleMedia({
        id: `${slotKey}_${Date.now()}`,
        slotKey,
        dataUrl,
        caption: defaultCaption || file.name,
        fileName: file.name,
        uploadedAt: Date.now(),
      });
      await refreshMedia();
      showToast('Sertifikat pelatihan berhasil diunggah.');
    } catch {
      showToast('Gagal mengunggah sertifikat. Coba gunakan file JPG/PNG.');
    }
  };

  const handleDeleteMedia = async (id: string) => {
    await deleteMediaItem(id);
    await refreshMedia();
    showToast('Foto dihapus dari portofolio.');
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(mediaItems, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'winna-portfolio-photos-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Cadangan foto berhasil diekspor.');
  };

  const handleImportBackup = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as StoredMediaItem[];
      if (!Array.isArray(parsed)) {
        throw new Error('Format cadangan tidak valid.');
      }
      await importMediaBundle(parsed);
      await refreshMedia();
      showToast('Cadangan foto berhasil dipulihkan.');
    } catch {
      showToast('File cadangan tidak valid.');
    }
  };

  const handleClearAll = async () => {
    await clearAllMedia();
    await refreshMedia();
    showToast('Seluruh foto unggahan telah direset.');
  };

  return (
    <div className="min-h-screen bg-[#FDF8F6] text-[#2B1410]">
      <Navbar />

      {isEditMode && (
        <PhotoStudioBanner
          mediaItems={mediaItems}
          onClose={() => setIsEditMode(false)}
          onExportBackup={handleExportBackup}
          onImportBackup={handleImportBackup}
          onClearAll={handleClearAll}
        />
      )}

      <main>
        <HeroSection
          portraitMedia={portraitMedia}
          isEditMode={isEditMode}
          onToggleEditMode={() => setIsEditMode((prev) => !prev)}
          onUploadPortrait={handleUploadPortrait}
          onDeleteMedia={handleDeleteMedia}
          onOpenLightbox={setLightboxItem}
        />

        <ProjectsSection
          mediaItems={mediaItems}
          isEditMode={isEditMode}
          onUploadSlotFiles={handleUploadSlotFiles}
          onDeleteMedia={handleDeleteMedia}
          onOpenLightbox={setLightboxItem}
        />

        <ExperienceSection
          mediaItems={mediaItems}
          isEditMode={isEditMode}
          onUploadSlotFiles={handleUploadSlotFiles}
          onDeleteMedia={handleDeleteMedia}
          onOpenLightbox={setLightboxItem}
        />

        <CredentialsSection
          mediaItems={mediaItems}
          isEditMode={isEditMode}
          onUploadSlotFiles={handleUploadSlotFiles}
          onReplaceSlotFile={handleReplaceSlotFile}
          onDeleteMedia={handleDeleteMedia}
          onOpenLightbox={setLightboxItem}
        />
      </main>

      <ContactSection />

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-5 py-3.5 font-display text-sm font-medium bg-[#2A120E] text-[#FDF8F6] border border-[#F9A8BC]/25 rounded-lg shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
