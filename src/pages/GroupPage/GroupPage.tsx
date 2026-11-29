import { useCallback } from "react";
import styled from "styled-components";
import { Button } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";

import { GroupHeader } from "@widgets/group-header";
import { GroupMap } from "@widgets/group-map";
import { AlbumsCarousel } from "@widgets/albums-carousel";
import { AddAlbumModal } from "@widgets/add-album-modal";
import { useAppDispatch } from "@app/hooks";
import { openModal } from "@features/ui";
import { useGetGroupQuery } from "@features/groups";
import { useGetAlbumsQuery } from "@features/albums";
import { useGetGroupPhotosQuery } from "@features/photos";
import { PhotoGallery, type Album, type Photo } from "@entities";
import { Error, Loading } from "@shared/ui";

// @spec groups-003

const NO_ALBUMS: Album[] = [];
const NO_PHOTOS: Photo[] = [];

const Page = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
`;

/**
 * Хедер группы `sticky` внутри этой секции: когда секция заканчивается,
 * его выталкивает вверх, а место занимает sticky-хедер галереи.
 */
const TopSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const isNotFound = (error: unknown) =>
  typeof error === "object" && error !== null && "status" in error && error.status === 404;

export const GroupPage = () => {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { data: group, isLoading, error, refetch } = useGetGroupQuery(id, { skip: !id });
  const { data: albums = NO_ALBUMS, isLoading: isAlbumsLoading } = useGetAlbumsQuery(id, {
    skip: !group,
  });
  const { data: photos = NO_PHOTOS, isLoading: isPhotosLoading } = useGetGroupPhotosQuery(id, {
    skip: !group,
  });

  const openAddAlbum = useCallback(() => {
    dispatch(openModal({ name: "add-album", payload: { groupId: id } }));
  }, [dispatch, id]);

  const openAlbum = useCallback(
    (albumId: string) => navigate(`/groups/${id}/albums/${albumId}`),
    [navigate, id],
  );

  if (isLoading) {
    return <Loading message="Загружаем историю..." />;
  }

  if (error || !group) {
    return isNotFound(error) || !error ? (
      <Error
        message="История не найдена"
        action={
          <Button component={Link} to="/groups">
            К списку историй
          </Button>
        }
      />
    ) : (
      <Error
        message="Не удалось загрузить историю"
        onRetry={refetch}
        retryLabel="Повторить"
      />
    );
  }

  return (
    <Page>
      <TopSection>
        <GroupHeader group={group} onAddAlbum={openAddAlbum} />
        <GroupMap group={group} albums={albums} />
        <AlbumsCarousel albums={albums} isLoading={isAlbumsLoading} onAlbumClick={openAlbum} />
      </TopSection>

      <PhotoGallery
        photos={photos}
        isLoading={isPhotosLoading}
        onAdd={openAddAlbum}
        showAddOnlyWhenStuck
      />

      <AddAlbumModal />
    </Page>
  );
};
