import { useCallback, useRef } from "react";
import styled from "styled-components";
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { GroupsList } from "@widgets/groups-list";
import { useAppDispatch } from "@app/hooks";
import { openModal } from "@features/ui/modalSlice";
import { useGetGroupsQuery, useGroupsPrefetch } from "@features/groups";
import { useAlbumsPrefetch } from "@features/albums";
import { usePrefetchPhotoFeed } from "@features/photos";
import { PageTitle } from "@shared/ui";

// @spec groups-001
// @spec groups-004
// @spec platform-007
// @spec photos-003

/** Самый короткий срок кеша среди предзагружаемого — история и альбомы (60 с по умолчанию RTK). */
const PREFETCH_TTL_MS = 60_000;

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(2)};
`;

export const GroupsPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { data: groups = [], isLoading, isError } = useGetGroupsQuery();

  const handleGroupClick = (groupId: string) => {
    navigate(`/groups/${groupId}`);
  };

  // Предзагрузка при намерении открыть историю: к нажатию данные и первые миниатюры уже в кеше.
  const prefetchGroup = useGroupsPrefetch("getGroup");
  const prefetchAlbums = useAlbumsPrefetch("getAlbums");
  const prefetchPhotos = usePrefetchPhotoFeed();
  // Когда предзагружали: повторяем, когда кеш наверняка истёк (а не один раз навсегда).
  const prefetchedAt = useRef(new Map<string, number>());
  const handleGroupIntent = useCallback(
    (groupId: string) => {
      const now = Date.now();
      const last = prefetchedAt.current.get(groupId);
      if (last !== undefined && now - last < PREFETCH_TTL_MS) return;
      prefetchedAt.current.set(groupId, now);
      prefetchGroup(groupId);
      prefetchAlbums(groupId);
      void prefetchPhotos({ kind: "group", id: groupId });
    },
    [prefetchGroup, prefetchAlbums, prefetchPhotos],
  );

  const handleCreateGroup = () => {
    dispatch(openModal({ name: "create-group" }));
  };

  return (
    <PageContainer>
      <PageTitle lead="Здесь живут ваши" title="общие истории" />
      {isError && (
        <Typography color="error">Не удалось загрузить истории</Typography>
      )}
      {!isError && (
        <GroupsList
          isLoading={isLoading}
          groups={groups}
          onGroupClick={handleGroupClick}
          onGroupIntent={handleGroupIntent}
          onCreate={handleCreateGroup}
        />
      )}
    </PageContainer>
  );
};
