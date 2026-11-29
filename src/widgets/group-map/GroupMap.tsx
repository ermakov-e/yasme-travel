import { useMemo, useState } from "react";
import styled from "styled-components";
import { Dialog, IconButton, Skeleton } from "@mui/material";
import {
  CloseRounded as CloseIcon,
  OpenInFullRounded as ExpandIcon,
} from "@mui/icons-material";

import type { Album, Group } from "@entities";
import { MapView, type MapMarker } from "@shared/ui/MapView";

// @spec groups-003
// @spec platform-007

const Block = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.5)};
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(2)} 0;
`;

const PreviewButton = styled.button`
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.card};
`;

const PreviewMap = styled(MapView)`
  height: ${({ theme }) => theme.spacing(20)};
  pointer-events: none;

  ${({ theme }) => theme.breakpoints.up("sm")} {
    height: ${({ theme }) => theme.spacing(28)};
  }
`;

const ExpandHint = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(0.5)};
  align-self: center;
  padding: ${({ theme }) => theme.spacing(0.5)} ${({ theme }) => theme.spacing(1.5)};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: none;
  cursor: pointer;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.text.secondary};

  & svg {
    font-size: 1rem;
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

const FullscreenMap = styled(MapView)`
  position: absolute;
  inset: 0;
`;

const CloseButton = styled(IconButton)`
  && {
    position: absolute;
    top: ${({ theme }) => theme.spacing(2)};
    left: ${({ theme }) => theme.spacing(2)};
    z-index: ${({ theme }) => theme.zIndex.fixed};
    background-color: ${({ theme }) => theme.colors.background.paper};
    color: ${({ theme }) => theme.colors.text.primary};
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  &&:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

interface GroupMapProps {
  readonly group: Group;
  readonly albums: Album[];
}

export const GroupMap = ({ group, albums }: GroupMapProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const markers = useMemo<MapMarker[]>(
    () => [
      {
        id: `group-${group.id}`,
        lat: group.location.lat,
        lng: group.location.lng,
        label: group.location.address ?? group.name,
        variant: "primary",
      },
      ...albums.map(
        (album): MapMarker => ({
          id: `album-${album.id}`,
          lat: album.location.lat,
          lng: album.location.lng,
          label: album.name,
          variant: "secondary",
        }),
      ),
    ],
    [group, albums],
  );

  const open = () => setIsOpen(true);

  return (
    <Block aria-label="Карта истории">
      <PreviewButton type="button" onClick={open} aria-label="Открыть карту на весь экран">
        <PreviewMap markers={markers} interactive={false} />
      </PreviewButton>
      <ExpandHint type="button" onClick={open}>
        <ExpandIcon />
        Развернуть карту
      </ExpandHint>

      <Dialog fullScreen open={isOpen} onClose={() => setIsOpen(false)}>
        <FullscreenMap markers={markers} />
        <CloseButton onClick={() => setIsOpen(false)} aria-label="Закрыть карту">
          <CloseIcon />
        </CloseButton>
      </Dialog>
    </Block>
  );
};

const PreviewSkeleton = styled(Skeleton)`
  && {
    width: 100%;
    height: ${({ theme }) => theme.spacing(20)};
    transform: none;
    border-radius: ${({ theme }) => theme.borderRadius.lg};
  }

  ${({ theme }) => theme.breakpoints.up("sm")} {
    && {
      height: ${({ theme }) => theme.spacing(28)};
    }
  }
`;

const HintSkeleton = styled(Skeleton)`
  && {
    align-self: center;
    width: 8rem;
    font-size: 0.8125rem;
    margin: ${({ theme }) => theme.spacing(0.5)} 0;
  }
`;

/** Скелетон блока карты тех же размеров: превью и подпись «Развернуть карту». */
export const GroupMapSkeleton = () => (
  <Block aria-hidden>
    <PreviewSkeleton variant="rectangular" animation="wave" />
    <HintSkeleton variant="text" />
  </Block>
);
