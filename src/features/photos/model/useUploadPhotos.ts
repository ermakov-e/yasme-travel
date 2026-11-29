import { useCallback, useState } from 'react';

import { useUploadPhotoMutation } from '../apiSlice';

// @spec photos-002

interface UseUploadPhotosParams {
  groupId: string;
  albumId: string | null;
}

/**
 * Загружает файлы в альбом параллельно (один запрос на файл).
 * `pendingCount` — сколько файлов ещё в пути: столько скелетонов показывает галерея.
 */
export const useUploadPhotos = ({ groupId, albumId }: UseUploadPhotosParams) => {
  const [uploadPhoto] = useUploadPhotoMutation();
  const [pendingCount, setPendingCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const upload = useCallback(
    async (files: File[]) => {
      if (!albumId) return;

      const images = files.filter((file) => file.type.startsWith('image/'));
      const skipped = files.length - images.length;
      setError(skipped > 0 ? `Пропущено файлов (не изображения): ${skipped}` : null);
      if (images.length === 0) return;

      setPendingCount((count) => count + images.length);

      const results = await Promise.all(
        images.map(async (file) => {
          try {
            await uploadPhoto({ groupId, albumId, file }).unwrap();
            return true;
          } catch {
            return false;
          } finally {
            setPendingCount((count) => count - 1);
          }
        }),
      );

      const failed = results.filter((ok) => !ok).length;
      if (failed > 0) setError(`Не удалось загрузить ${failed} фото`);
    },
    [albumId, groupId, uploadPhoto],
  );

  const resetError = useCallback(() => setError(null), []);

  return { upload, pendingCount, error, resetError };
};
