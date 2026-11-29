import styled from "styled-components";

import { AlbumCard, AlbumCardSkeleton, type Album } from "@entities";

// @spec groups-003

const SKELETONS = 3;

const Block = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  padding: ${({ theme }) => theme.spacing(2)} 0 ${({ theme }) => theme.spacing(3)};
`;

const Title = styled.h2`
  margin: 0;
  padding: 0 ${({ theme }) => theme.spacing(2)};
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`;

const Track = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(1.5)};
  padding: 0 ${({ theme }) => theme.spacing(2)};
  scroll-padding: 0 ${({ theme }) => theme.spacing(2)};
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Empty = styled.p`
  margin: 0;
  padding: 0 ${({ theme }) => theme.spacing(2)};
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

interface AlbumsCarouselProps {
  readonly albums: Album[];
  readonly isLoading?: boolean;
  readonly onAlbumClick: (albumId: string) => void;
}

export const AlbumsCarousel = ({ albums, isLoading = false, onAlbumClick }: AlbumsCarouselProps) => (
  <Block aria-label="Альбомы">
    <Title>Альбомы</Title>
    {!isLoading && albums.length === 0 ? (
      <Empty>Альбомов пока нет</Empty>
    ) : (
      <Track>
        {isLoading
          ? Array.from({ length: SKELETONS }, (_, i) => <AlbumCardSkeleton key={i} />)
          : albums.map((album) => (
              <AlbumCard key={album.id} album={album} onClick={onAlbumClick} />
            ))}
      </Track>
    )}
  </Block>
);
