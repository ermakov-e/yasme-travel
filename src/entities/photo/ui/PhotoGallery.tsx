import { useRef, useState } from "react";
import styled from "styled-components";
import { Alert, IconButton, Skeleton } from "@mui/material";
import {
  ArrowBackRounded as ArrowBackIcon,
  PhotoLibraryOutlined as PhotoLibraryIcon,
} from "@mui/icons-material";

import { AddIconButton } from "@shared/ui/AddIconButton";
import { glassSurface } from "@shared/ui/glass";

import type { PhotoDateLabel, PhotoGridItem, PhotoSection } from "../types";
import { formatPhotoDate, formatPhotoMonth } from "../lib/formatPhotoDate";
import { useIsStuck } from "../lib/useIsStuck";

import { VirtualPhotoGrid } from "./VirtualPhotoGrid";

// @spec photos-002
// @spec platform-006
// @spec photos-003

/** Пока грузится сводка — статичная сетка скелетонов на первый экран. */
const LOADING_SKELETONS = 12;

const formatLabel = (label: PhotoDateLabel) =>
  !label ? "" : label.kind === "day" ? formatPhotoDate(label.iso) : formatPhotoMonth(label.month);

const Section = styled.section`
  display: flex;
  flex-direction: column;
`;

/** Компактный хедер: «Назад» и заголовок слева (в линию с остальными блоками), «+» справа. */
const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  min-height: ${({ theme }) => theme.spacing(6.5)};
  padding: ${({ theme }) => theme.spacing(0.75)} ${({ theme }) => theme.spacing(2)};
  border-bottom: ${({ theme }) => theme.glass.hairline};
  ${glassSurface}
`;

const Titles = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
`;

const Title = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.text.primary};
`;

const DateText = styled.span`
  font-size: 0.75rem;
  line-height: 1.3;
  min-height: 1.3em;
  color: ${({ theme }) => theme.colors.grey[500]};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(0.25)};
`;

const DateSkeleton = styled(Skeleton)`
  && {
    width: 6.5rem;
    font-size: 0.75rem;
  }
`;

const CellSkeleton = styled(Skeleton)`
  && {
    width: 100%;
    height: auto;
    aspect-ratio: 1;
    transform: none;
    border-radius: 0;
  }
`;

const Empty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  padding: ${({ theme }) => theme.spacing(6)} ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 0.9375rem;
`;

const EmptyIcon = styled(PhotoLibraryIcon)`
  && {
    font-size: 2.5rem;
    color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

const Notice = styled(Alert)`
  && {
    margin: ${({ theme }) => theme.spacing(1)} ${({ theme }) => theme.spacing(2)};
    border-radius: ${({ theme }) => theme.borderRadius.md};
  }
`;

/** Нулевой маячок перед sticky-хедером: по нему видно, что хедер прилип. */
const StickySentinel = styled.div`
  height: 0;
`;

const AddSlot = styled.div<{ $visible: boolean }>`
  display: flex;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  visibility: ${({ $visible }) => ($visible ? "visible" : "hidden")};
  transform: scale(${({ $visible }) => ($visible ? 1 : 0.8)});
  transition: opacity ${({ theme }) => theme.transitions.fast},
    transform ${({ theme }) => theme.transitions.fast},
    visibility ${({ theme }) => theme.transitions.fast};
`;

export interface PhotoGalleryProps {
  /** Всего ячеек (загружаемые + фото). Сетка спрашивает ячейку по индексу. */
  readonly count: number;
  readonly getItem: (index: number) => PhotoGridItem;
  /** Дата для хедера по индексу верхней видимой ячейки. */
  readonly dateAt?: (index: number) => PhotoDateLabel;
  /** Начала месяцев — для быстрой прокрутки. */
  readonly sections?: PhotoSection[];
  /** Видимый диапазон ячеек [start, end) — чтобы лента грузила нужные страницы. */
  readonly onRangeChange?: (start: number, end: number) => void;
  readonly isLoading?: boolean;
  readonly title?: string;
  readonly onAdd?: () => void;
  /**
   * Показывать кнопку «+» только когда хедер прилип к верху экрана.
   * Нужно там, где выше на странице уже есть своя кнопка добавления.
   */
  readonly showAddOnlyWhenStuck?: boolean;
  readonly onBack?: () => void;
  readonly notice?: string | null;
  readonly onNoticeClose?: () => void;
}

const NO_SECTIONS: PhotoSection[] = [];

export const PhotoGallery = ({
  count,
  getItem,
  dateAt,
  sections = NO_SECTIONS,
  onRangeChange,
  isLoading = false,
  title = "Галерея",
  onAdd,
  showAddOnlyWhenStuck = false,
  onBack,
  notice,
  onNoticeClose,
}: PhotoGalleryProps) => {
  const headerRef = useRef<HTMLElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const isStuck = useIsStuck(sentinelRef, showAddOnlyWhenStuck);
  const isAddVisible = !showAddOnlyWhenStuck || isStuck;

  // Индекс верхней видимой ячейки сообщает сетка; дату даёт лента.
  const [topIndex, setTopIndex] = useState(0);
  const dateLabel = !isLoading && count > 0 ? formatLabel(dateAt?.(Math.min(topIndex, count - 1)) ?? null) : "";
  const isEmpty = !isLoading && count === 0;

  return (
    <Section aria-label={title}>
      <StickySentinel ref={sentinelRef} aria-hidden />
      <Header ref={headerRef}>
        {onBack && (
          <IconButton onClick={onBack} aria-label="Назад" size="small" edge="start">
            <ArrowBackIcon />
          </IconButton>
        )}
        <Titles>
          <Title>{title}</Title>
          <DateText>
            {isLoading ? (
              <DateSkeleton variant="text" aria-hidden />
            ) : (
              dateLabel
            )}
          </DateText>
        </Titles>
        {onAdd && (
          <AddSlot $visible={isAddVisible}>
            <AddIconButton onClick={onAdd} label="Добавить фото" size="small" />
          </AddSlot>
        )}
      </Header>

      {notice && (
        <Notice severity="warning" onClose={onNoticeClose}>
          {notice}
        </Notice>
      )}

      {isEmpty ? (
        <Empty>
          <EmptyIcon />
          Пока нет фотографий
        </Empty>
      ) : isLoading ? (
        <Grid aria-busy>
          {Array.from({ length: LOADING_SKELETONS }, (_, i) => (
            <CellSkeleton key={i} variant="rectangular" animation="wave" />
          ))}
        </Grid>
      ) : (
        <VirtualPhotoGrid
          count={count}
          getItem={getItem}
          sections={sections}
          onRangeChange={onRangeChange}
          onTopIndexChange={setTopIndex}
          headerRef={headerRef}
        />
      )}
    </Section>
  );
};
