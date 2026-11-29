import { useMemo } from "react";
import styled from "styled-components";
import { Skeleton } from "@mui/material";

import { useGetFriendsQuery, useGetGroupsQuery } from "@features/groups";
import { countSharedGroups } from "@entities";
import { pluralize } from "@shared/lib";
import { Error, PageTitle } from "@shared/ui";
import { SkeletonAvatar } from "@shared/ui/SkeletonAvatar";

// @spec platform-002
// @spec platform-007

const SKELETON_ROWS = 6;

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(2)};
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: ${({ theme }) => theme.spacing(0.5)} 0;
  list-style: none;
  background-color: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.card};
`;

const Row = styled.li`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  padding: ${({ theme }) => theme.spacing(1.25)} ${({ theme }) => theme.spacing(2)};

  & + & {
    border-top: 1px solid ${({ theme }) => theme.colors.border.light};
  }
`;

const FriendAvatar = styled(SkeletonAvatar)`
  && {
    width: ${({ theme }) => theme.spacing(6)};
    height: ${({ theme }) => theme.spacing(6)};
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const Name = styled.span`
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
`;

const Caption = styled.span<{ $muted: boolean }>`
  font-size: 0.8125rem;
  color: ${({ theme, $muted }) => ($muted ? theme.colors.grey[500] : theme.colors.text.secondary)};
`;

const AvatarSkeleton = styled(Skeleton)`
  && {
    width: ${({ theme }) => theme.spacing(6)};
    height: ${({ theme }) => theme.spacing(6)};
    flex-shrink: 0;
  }
`;

const NameSkeleton = styled(Skeleton)`
  && {
    width: 8rem;
    font-size: 1rem;
  }
`;

const CaptionSkeleton = styled(Skeleton)`
  && {
    width: 6rem;
    font-size: 0.8125rem;
  }
`;

const formatShared = (count: number) =>
  count > 0
    ? `${count} ${pluralize(count, ["общая история", "общие истории", "общих историй"])}`
    : "Пока нет общих историй";

export const FriendsPage = () => {
  const friendsQuery = useGetFriendsQuery();
  const groupsQuery = useGetGroupsQuery();

  const sharedCounts = useMemo(
    () => countSharedGroups(groupsQuery.data ?? []),
    [groupsQuery.data],
  );

  const isLoading = friendsQuery.isLoading || groupsQuery.isLoading;
  const isError = friendsQuery.isError || groupsQuery.isError;
  const friends = friendsQuery.data ?? [];

  const retry = () => {
    friendsQuery.refetch();
    groupsQuery.refetch();
  };

  return (
    <PageContainer>
      <PageTitle lead="Те, с кем вы" title="делите истории" />
      {isLoading && (
        <List aria-busy aria-label="Друзья загружаются">
          {Array.from({ length: SKELETON_ROWS }, (_, i) => (
            <Row key={i} aria-hidden>
              <AvatarSkeleton variant="circular" animation="wave" />
              <Info>
                <NameSkeleton variant="text" />
                <CaptionSkeleton variant="text" />
              </Info>
            </Row>
          ))}
        </List>
      )}
      {!isLoading && isError && (
        <Error message="Не удалось загрузить друзей" onRetry={retry} />
      )}
      {!isLoading && !isError && (
        <List aria-label="Друзья">
          {friends.map((friend) => {
            const shared = sharedCounts.get(friend.id) ?? 0;
            return (
              <Row key={friend.id}>
                <FriendAvatar src={friend.avatar} />
                <Info>
                  <Name>{friend.name}</Name>
                  <Caption $muted={shared === 0}>{formatShared(shared)}</Caption>
                </Info>
              </Row>
            );
          })}
        </List>
      )}
    </PageContainer>
  );
};
