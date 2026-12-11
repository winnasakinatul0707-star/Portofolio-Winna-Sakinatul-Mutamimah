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
  deleteSlotMedia,
  getAllMedia,
  getInitialMedia,
  importMediaBundle,
  replaceSlotSingleMedia,
  saveMediaItem,
  StoredMediaItem,
} from './data/mediaStore';

export default function App() {
  const isProductionBuild = import.meta.env.PROD;
  const [mediaItems, setMediaItems] = useState<StoredMediaItem[]>(() =>
    isProductionBuild ? getInitialMedia() : []
  );
  const [isEditMode, setIsEditMode] = useState(false);
  const [isPublishedPreview, setIsPublishedPreview] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const canEdit = !isProductionBuild && !isPublishedPreview;
  const effectiveEditMode = canEdit && isEditMode;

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
    if (!isProductionBuild) {
      refreshMedia();
    }
  }, [isProductionBuild]);

  const portraitMedia = mediaItems.find((item) => item.slotKey === 'hero_portrait');

  const handleTogglePublishedPreview = () => {
    if (isProductionBuild) return;
    setIsPublishedPreview((prev) => {
      const next = !prev;
      if (next) {
        setIsEditMode(false);
      }
      return next;
    });
  };

  const handleUploadPortrait = async (file: File) => {
    if (!canEdit) return;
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
      showToast('Profile photo uploaded and saved to the project.');
    } catch (err) {
      showToast(
        err instanceof Error
          ? err.message
          : 'Failed to process photo. Please use a valid image format (JPG/PNG/WEBP).'
      );
    }
  };

  const handleUploadSlotFiles = async (
    slotKey: string,
    files: FileList,
    defaultCaption?: string
  ) => {
    if (!canEdit) return;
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
      showToast(`${fileArray.length} photo(s) saved to the project.`);
    } catch (err) {
      showToast(
        err instanceof Error
          ? err.message
          : 'Failed to upload some photos. Please try JPG/PNG files.'
      );
    }
  };

  const handleReplaceSlotFile = async (
    slotKey: string,
    file: File,
    defaultCaption?: string
  ) => {
    if (!canEdit) return;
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
      showToast('Training certificate saved to the project.');
    } catch (err) {
      showToast(
        err instanceof Error
          ? err.message
          : 'Failed to upload certificate. Please try a JPG/PNG file.'
      );
    }
  };

  const handleDeleteMedia = async (id: string) => {
    if (!canEdit) return;
    try {
      await deleteMediaItem(id);
      await refreshMedia();
      showToast('Photo removed from portfolio.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete photo.');
    }
  };

  const handleDeleteSlotMedia = async (slotKey: string) => {
    if (!canEdit) return;
    try {
      await deleteSlotMedia(slotKey);
      await refreshMedia();
      showToast('Photos in this section were removed. Upload replacement photos anytime.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete photos.');
    }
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
    showToast('Photo backup exported.');
  };

  const handleImportBackup = async (file: File) => {
    if (!canEdit) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as StoredMediaItem[];
      if (!Array.isArray(parsed)) {
        throw new Error('Invalid backup format.');
      }
      await importMediaBundle(parsed);
      await refreshMedia();
      showToast('Photo backup restored to the project.');
    } catch {
      showToast('Invalid backup file.');
    }
  };

  const handleClearAll = async () => {
    if (!canEdit) return;
    try {
      await clearAllMedia();
      await refreshMedia();
      showToast('All uploaded photos have been reset.');
    } catch {
      showToast('Failed to reset photos.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7F9] text-[#2B1115]">
      <Navbar />

      {effectiveEditMode && (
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
          canEdit={canEdit}
          isEditMode={effectiveEditMode}
          isPublishedPreview={isPublishedPreview}
          onTogglePublishedPreview={handleTogglePublishedPreview}
          onToggleEditMode={() => canEdit && setIsEditMode((prev) => !prev)}
          onUploadPortrait={handleUploadPortrait}
          onDeleteMedia={handleDeleteMedia}
          onOpenLightbox={setLightboxItem}
        />

        <ProjectsSection
          mediaItems={mediaItems}
          canEdit={canEdit}
          isEditMode={effectiveEditMode}
          onUploadSlotFiles={handleUploadSlotFiles}
          onDeleteMedia={handleDeleteMedia}
          onDeleteSlotMedia={handleDeleteSlotMedia}
          onOpenLightbox={setLightboxItem}
        />

        <ExperienceSection
          mediaItems={mediaItems}
          canEdit={canEdit}
          isEditMode={effectiveEditMode}
          onUploadSlotFiles={handleUploadSlotFiles}
          onDeleteMedia={handleDeleteMedia}
          onDeleteSlotMedia={handleDeleteSlotMedia}
          onOpenLightbox={setLightboxItem}
        />

        <CredentialsSection
          mediaItems={mediaItems}
          canEdit={canEdit}
          isEditMode={effectiveEditMode}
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
          className="fixed bottom-5 right-5 z-50 px-5 py-3.5 font-display text-sm font-medium bg-[#330D17] text-[#FFF7F9] border border-[#FF9EB7]/35 rounded-lg shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
