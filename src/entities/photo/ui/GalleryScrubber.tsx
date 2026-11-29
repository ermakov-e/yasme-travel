import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import styled, { useTheme } from "styled-components";
import { UnfoldMoreRounded as HandleIcon } from "@mui/icons-material";

import { glassSurface } from "@shared/ui/glass";

import type { PhotoSection } from "../types";
import { formatPhotoMonth } from "../lib/formatPhotoDate";

// @spec photos-003

/** Высота ручки — она же отступ, на который ручка не выходит за трек. */
const THUMB_FACTOR = 5;

const Track = styled.div<{ $top: number; $active: boolean }>`
  position: fixed;
  top: ${({ $top }) => $top}px;
  right: 0;
  bottom: calc(
    ${({ theme }) => theme.sizes.tabBar} + env(safe-area-inset-bottom) + ${({ theme }) => theme.spacing(1)}
  );
  z-index: ${({ theme }) => theme.zIndex.sticky};
  width: ${({ theme }) => theme.spacing(5)};
  touch-action: none;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  visibility: ${({ $active }) => ($active ? "visible" : "hidden")};
  /* Появляется сразу, исчезает через 1,2 с после остановки прокрутки */
  transition: ${({ $active }) =>
    $active ? "opacity 150ms ease, visibility 0s" : "opacity 300ms ease 1200ms, visibility 0s 1500ms"};
`;

const Thumb = styled.div`
  position: absolute;
  top: 0;
  right: ${({ theme }) => theme.spacing(0.5)};
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.spacing(3)};
  height: ${({ theme }) => theme.spacing(THUMB_FACTOR)};
  border: ${({ theme }) => theme.glass.hairline};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  box-shadow: ${({ theme }) => theme.shadows.md};
  color: ${({ theme }) => theme.colors.grey[600]};
  cursor: grab;
  will-change: transform;
  ${glassSurface}

  & svg {
    font-size: 1.125rem;
  }
`;

const Bubble = styled.div`
  position: absolute;
  top: 50%;
  right: calc(100% + ${({ theme }) => theme.spacing(1)});
  transform: translateY(-50%);
  padding: ${({ theme }) => theme.spacing(0.75)} ${({ theme }) => theme.spacing(1.5)};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  box-shadow: ${({ theme }) => theme.shadows.md};
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text.primary};
  ${glassSurface}
`;

export interface GalleryScrubberProps {
  /** Текущая прокрутка окна. */
  readonly scrollOffset: number;
  /** Позиция начала сетки в документе. */
  readonly scrollMargin: number;
  /** Полная высота сетки. */
  readonly contentHeight: number;
  readonly viewportHeight: number;
  /** Высота sticky-хедера галереи: под ним начинается видимая область. */
  readonly headerHeight: number;
  readonly isScrolling: boolean;
  readonly count: number;
  readonly sections: PhotoSection[];
  readonly onScrollTo: (offset: number) => void;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Быстрая прокрутка по датам, как в медиатеке iPhone. */
export const GalleryScrubber = ({
  scrollOffset,
  scrollMargin,
  contentHeight,
  viewportHeight,
  headerHeight,
  isScrolling,
  count,
  sections,
  onScrollTo,
}: GalleryScrubberProps) => {
  const theme = useTheme();
  const thumbHeight = parseFloat(theme.spacing(THUMB_FACTOR));
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackHeight, setTrackHeight] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(([entry]) => setTrackHeight(entry.contentRect.height));
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Диапазон прокрутки, где сетка под хедером: от начала до конца галереи.
  const start = scrollMargin - headerHeight;
  const end = scrollMargin + contentHeight - viewportHeight;
  const range = end - start;
  const progress = range > 0 ? clamp((scrollOffset - start) / range) : 0;
  const inGallery = scrollOffset >= start - 1;

  const thumbY = progress * Math.max(0, trackHeight - thumbHeight);

  const scrollToPointer = useCallback(
    (clientY: number) => {
      const track = trackRef.current;
      if (!track || range <= 0) return;
      const rect = track.getBoundingClientRect();
      const usable = Math.max(1, rect.height - thumbHeight);
      const next = clamp((clientY - rect.top - thumbHeight / 2) / usable);
      onScrollTo(start + next * range);
    },
    [onScrollTo, range, start, thumbHeight],
  );

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    scrollToPointer(event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging) scrollToPointer(event.clientY);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.releasePointerCapture(event.pointerId);
    setDragging(false);
  };

  const index = Math.round(progress * Math.max(0, count - 1));
  let month: string | undefined;
  for (const section of sections) {
    if (section.startIndex > index) break;
    month = section.month;
  }

  return (
    <Track
      ref={trackRef}
      $top={headerHeight}
      $active={inGallery && (isScrolling || dragging)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="scrollbar"
      aria-orientation="vertical"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Быстрая прокрутка по датам"
    >
      <Thumb style={{ transform: `translateY(${thumbY}px)` }}>
        <HandleIcon />
        {dragging && month && <Bubble>{formatPhotoMonth(month)}</Bubble>}
      </Thumb>
    </Track>
  );
};
