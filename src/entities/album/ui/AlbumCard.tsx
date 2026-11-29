import styled from "styled-components";
import { Skeleton } from "@mui/material";

import type { Album } from "../types";

const CardButton = styled.button`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.75)};
  width: ${({ theme }) => theme.spacing(17)};
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: none;
  text-align: left;
  cursor: pointer;
  scroll-snap-align: start;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  transition: transform ${({ theme }) => theme.transitions.fast};

  &:active {
    transform: scale(0.97);
  }
`;

const Cover = styled.img`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  display: block;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.card};
  background-color: ${({ theme }) => theme.colors.grey[100]};
`;

const Name = styled.span`
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.text.primary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Count = styled.span`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const SkeletonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.75)};
  width: ${({ theme }) => theme.spacing(17)};
  flex-shrink: 0;
`;

const SkeletonCover = styled(Skeleton)`
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
`;

interface AlbumCardProps {
  readonly album: Album;
  readonly onClick?: (albumId: string) => void;
}

export const AlbumCard = ({ album, onClick }: AlbumCardProps) => (
  <CardButton
    type="button"
    onClick={() => onClick?.(album.id)}
    aria-label={`Открыть альбом ${album.name}`}
  >
    <Cover src={album.coverImage} alt={album.name} loading="lazy" />
    <Name>{album.name}</Name>
    <Count>
      {album.photosCount} фото
    </Count>
  </CardButton>
);

export const AlbumCardSkeleton = () => (
  <SkeletonWrapper aria-hidden>
    <SkeletonCover variant="rectangular" />
    <Skeleton variant="text" width="80%" />
    <Skeleton variant="text" width="40%" />
  </SkeletonWrapper>
);
