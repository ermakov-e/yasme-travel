import { PhotoGallery } from "@entities";
import { useGetAlbumPhotosQuery, useUploadPhotos } from "@features/photos";
import { useFilePicker } from "@shared/hooks";

interface StepAlbumPhotosProps {
  groupId: string;
  albumId: string;
}

export const StepAlbumPhotos = ({ groupId, albumId }: StepAlbumPhotosProps) => {
  const { data: photos = [], isLoading } = useGetAlbumPhotosQuery(albumId);
  const { upload, pendingCount, error, resetError } = useUploadPhotos({ groupId, albumId });
  const picker = useFilePicker({ accept: "image/*", multiple: true, onSelect: upload });

  return (
    <>
      {picker.input}
      <PhotoGallery
        photos={photos}
        isLoading={isLoading}
        pendingCount={pendingCount}
        onAdd={picker.open}
        notice={error}
        onNoticeClose={resetError}
      />
    </>
  );
};
