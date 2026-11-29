import { useCallback } from "react";
import styled from "styled-components";
import { Button } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useGetAlbumQuery } from "@features/albums";
import { useGetAlbumPhotosQuery, useUploadPhotos } from "@features/photos";
import { PhotoGallery, type Photo } from "@entities";
import { useFilePicker } from "@shared/hooks";
import { Error } from "@shared/ui";

// @spec photos-002
// @spec platform-007

const NO_PHOTOS: Photo[] = [];

const Page = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
  background-color: ${({ theme }) => theme.colors.background.paper};
`;

const isNotFound = (error: unknown) =>
  typeof error === "object" && error !== null && "status" in error && error.status === 404;

export const AlbumPage = () => {
  const { id = "", albumId = "" } = useParams<{ id: string; albumId: string }>();
  const navigate = useNavigate();

  const { data: album, isLoading, error, refetch } = useGetAlbumQuery(albumId, {
    skip: !albumId,
  });
  const { data: photos = NO_PHOTOS, isLoading: isPhotosLoading } = useGetAlbumPhotosQuery(
    albumId,
    { skip: !album },
  );

  const { upload, pendingCount, error: uploadError, resetError } = useUploadPhotos({
    groupId: id,
    albumId: album ? album.id : null,
  });
  const picker = useFilePicker({ accept: "image/*", multiple: true, onSelect: upload });

  const goBack = useCallback(() => navigate(`/groups/${id}`), [navigate, id]);

  if (isLoading) {
    // Сразу галерея-скелетон с «Назад», без спиннера
    return (
      <Page aria-busy>
        <PhotoGallery photos={NO_PHOTOS} isLoading onBack={goBack} />
      </Page>
    );
  }

  const belongsToGroup = album?.groupId === id;

  if (error || !album || !belongsToGroup) {
    return error && !isNotFound(error) ? (
      <Error message="Не удалось загрузить альбом" onRetry={refetch} retryLabel="Повторить" />
    ) : (
      <Error
        message="Альбом не найден"
        action={
          <Button component={Link} to={`/groups/${id}`}>
            К истории
          </Button>
        }
      />
    );
  }

  return (
    <Page>
      {picker.input}
      <PhotoGallery
        photos={photos}
        isLoading={isPhotosLoading}
        pendingCount={pendingCount}
        onBack={goBack}
        onAdd={picker.open}
        notice={uploadError}
        onNoticeClose={resetError}
      />
    </Page>
  );
};
