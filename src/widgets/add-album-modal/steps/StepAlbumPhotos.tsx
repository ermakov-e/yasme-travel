import { PhotoGallery } from "@entities";
import { usePhotoFeed, useUploadPhotos } from "@features/photos";
import { useFilePicker } from "@shared/hooks";

interface StepAlbumPhotosProps {
  groupId: string;
  albumId: string;
}

export const StepAlbumPhotos = ({ groupId, albumId }: StepAlbumPhotosProps) => {
  const { upload, pendingCount, error, resetError } = useUploadPhotos({ groupId, albumId });
  const feed = usePhotoFeed({ kind: "album", id: albumId }, pendingCount);
  const picker = useFilePicker({ accept: "image/*", multiple: true, onSelect: upload });

  return (
    <>
      {picker.input}
      <PhotoGallery
        {...feed}
        onAdd={picker.open}
        notice={error}
        onNoticeClose={resetError}
      />
    </>
  );
};
