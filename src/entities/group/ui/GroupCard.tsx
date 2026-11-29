import styled from 'styled-components';
import { Skeleton } from '@mui/material';

import { pluralize } from '@shared/lib';
import { SkeletonAvatar } from '@shared/ui/SkeletonAvatar';
import { SkeletonImage } from '@shared/ui/SkeletonImage';

import type { Group } from '../types';

// @spec groups-004

const MAX_AVATARS = 3;

/** «24 фото · 2 альбома»; пустые счётчики не показываются. */
const formatStats = ({ photosCount, albumsCount }: Group) =>
  [
    photosCount > 0 ? `${photosCount} фото` : null,
    albumsCount > 0
      ? `${albumsCount} ${pluralize(albumsCount, ['альбом', 'альбома', 'альбомов'])}`
      : null,
  ]
    .filter(Boolean)
    .join(' · ');

interface GroupCardProps {
  readonly group: Group;
  readonly onClick?: (groupId: string) => void;
  /** Намерение открыть (наведение, нажатие, фокус) — для предзагрузки. */
  readonly onIntent?: (groupId: string) => void;
}

const Card = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background-color: ${({ theme }) => theme.colors.grey[100]};
  box-shadow: ${({ theme }) => theme.shadows.card};
  cursor: pointer;
  transition: transform ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.normal};

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.cardHover};
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

const CoverImage = styled(SkeletonImage)`
  && {
    position: absolute;
    inset: 0;
  }
`;

const Content = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing(0.75)};
  padding: ${({ theme }) => theme.spacing(1.5)};
  background: ${({ theme }) => theme.colors.overlay.scrim};
`;

const GroupName = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.text.inverse};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Stats = styled.span`
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.text.inverse};
  opacity: 0.85;
`;

const Members = styled.div`
  display: flex;
  align-items: center;
  margin-top: ${({ theme }) => theme.spacing(0.25)};

  & > * + * {
    margin-left: -${({ theme }) => theme.spacing(0.75)};
  }
`;

const MemberAvatar = styled(SkeletonAvatar)`
  && {
    width: ${({ theme }) => theme.spacing(3)};
    height: ${({ theme }) => theme.spacing(3)};
    border: 2px solid ${({ theme }) => theme.colors.text.inverse};
  }
`;

/** Плашка «+N»: остальные участники есть, но не показаны. */
const MoreMembers = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${({ theme }) => theme.spacing(3)};
  min-width: ${({ theme }) => theme.spacing(3)};
  padding: 0 ${({ theme }) => theme.spacing(0.75)};
  border: 2px solid ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text.inverse};
  font-size: 0.6875rem;
  font-weight: 700;
  line-height: 1;
`;

export const GroupCard = ({ group, onClick, onIntent }: GroupCardProps) => {
  const stats = formatStats(group);
  const visibleMembers = group.members.slice(0, MAX_AVATARS);
  const hiddenCount = group.members.length - visibleMembers.length;

  const handleClick = () => {
    onClick?.(group.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.(group.id);
    }
  };

  return (
    <Card
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onPointerEnter={() => onIntent?.(group.id)}
      onPointerDown={() => onIntent?.(group.id)}
      onFocus={() => onIntent?.(group.id)}
      tabIndex={0}
      role="button"
      aria-label={`Открыть историю ${group.name}`}
    >
      <CoverImage src={group.coverImage} />
      <Content>
        <GroupName>{group.name}</GroupName>
        {stats && <Stats>{stats}</Stats>}
        {group.members.length > 0 && (
          <Members aria-label={`Участников: ${group.members.length}`}>
            {visibleMembers.map((member) => (
              <MemberAvatar key={member.id} src={member.avatar} alt={member.name} />
            ))}
            {hiddenCount > 0 && (
              <MoreMembers title={`Ещё ${hiddenCount}`}>+{hiddenCount}</MoreMembers>
            )}
          </Members>
        )}
      </Content>
    </Card>
  );
};

const SkeletonCard = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background-color: ${({ theme }) => theme.colors.grey[100]};
`;

const SkeletonFill = styled(Skeleton)`
  && {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: none;
  }
`;

const SkeletonContent = styled.div`
  position: absolute;
  left: ${({ theme }) => theme.spacing(1.5)};
  right: ${({ theme }) => theme.spacing(1.5)};
  bottom: ${({ theme }) => theme.spacing(1.5)};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.5)};
`;

const AvatarSkeleton = styled(Skeleton)`
  && {
    width: ${({ theme }) => theme.spacing(3)};
    height: ${({ theme }) => theme.spacing(3)};
  }
`;

/** Скелетон карточки истории той же формы (4:5): обложка, название, счётчики, аватары. */
export const GroupCardSkeleton = () => (
  <SkeletonCard aria-hidden>
    <SkeletonFill variant="rectangular" animation="wave" />
    <SkeletonContent>
      <Skeleton variant="text" width="75%" />
      <Skeleton variant="text" width="50%" />
      <AvatarSkeleton variant="circular" />
    </SkeletonContent>
  </SkeletonCard>
);
