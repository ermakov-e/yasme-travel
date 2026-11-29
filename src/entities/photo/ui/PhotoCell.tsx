import { memo } from "react";
import styled from "styled-components";
import { Skeleton } from "@mui/material";

import { SkeletonImage } from "@shared/ui/SkeletonImage";

import type { PhotoGridItem } from "../types";
import { thumbSrc, thumbSrcSet, thumbhashPlaceholder } from "../lib/thumbs";

// @spec photos-003

/** Первые ячейки грузятся сразу и с высоким приоритетом — это первый экран. */
const EAGER_CELLS = 18;

/** Сетка — 3 колонки: на мобильном ячейка ≈ треть экрана, в модалке/на десктопе — до 300px. */
export const CELL_SIZES = "(min-width: 960px) 300px, 34vw";

const Cell = styled.div`
  position: relative;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.grey[100]};
`;

const Image = styled(SkeletonImage)`
  position: absolute;
  inset: 0;
`;

const PendingSkeleton = styled(Skeleton)`
  && {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: none;
    border-radius: 0;
  }
`;

interface PhotoCellProps {
  readonly item: PhotoGridItem;
  readonly index: number;
}

export const PhotoCell = memo(({ item, index }: PhotoCellProps) => {
  if (item.kind === "pending") {
    return (
      <Cell aria-label="Фото загружается">
        <PendingSkeleton variant="rectangular" animation="wave" />
      </Cell>
    );
  }

  // Страница ещё не пришла — статичный плейсхолдер без анимации (их может быть много).
  if (item.kind === "placeholder") return <Cell aria-hidden />;

  const { photo } = item;
  const isEager = index < EAGER_CELLS;
  return (
    <Cell>
      <Image
        src={thumbSrc(photo)}
        srcSet={thumbSrcSet(photo)}
        sizes={CELL_SIZES}
        placeholder={thumbhashPlaceholder(photo.thumbhash)}
        loading={isEager ? "eager" : "lazy"}
        fetchPriority={isEager ? "high" : "auto"}
      />
    </Cell>
  );
});

PhotoCell.displayName = "PhotoCell";
