import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import styled, { useTheme } from "styled-components";
import {
  useVirtualizer,
  useWindowVirtualizer,
  type Virtualizer,
} from "@tanstack/react-virtual";

import type { PhotoGridItem, PhotoSection } from "../types";
import { findScrollParent } from "../lib/findScrollParent";

import { PhotoCell } from "./PhotoCell";
import { GalleryScrubber } from "./GalleryScrubber";

// @spec photos-003

const COLUMNS = 3;
/** Строк сверх видимых сверху и снизу. */
const OVERSCAN_ROWS = 6;
/** Ползунок нужен, когда сетка длиннее трёх экранов. */
const SCRUBBER_MIN_SCREENS = 3;

const Container = styled.div`
  position: relative;
  width: 100%;
`;

const Row = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  display: grid;
  grid-template-columns: repeat(${COLUMNS}, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing(0.25)};
  width: 100%;
`;

/** Невидимый элемент: по нему находим контейнер прокрутки до первого рендера сетки. */
const Probe = styled.div`
  height: 0;
`;

export interface VirtualPhotoGridProps {
  readonly count: number;
  readonly getItem: (index: number) => PhotoGridItem;
  readonly sections: PhotoSection[];
  readonly onRangeChange?: (start: number, end: number) => void;
  readonly onTopIndexChange: (index: number) => void;
  readonly headerRef: RefObject<HTMLElement | null>;
}

interface GridMetrics {
  width: number;
  scrollMargin: number;
  headerHeight: number;
}

/** Ширина сетки, её позиция в прокручиваемой области и высота хедера — через ResizeObserver. */
const useGridMetrics = (
  containerRef: RefObject<HTMLDivElement | null>,
  headerRef: RefObject<HTMLElement | null>,
  scrollElement: HTMLElement | null,
): GridMetrics => {
  const [metrics, setMetrics] = useState<GridMetrics>({ width: 0, scrollMargin: 0, headerHeight: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const rect = container.getBoundingClientRect();
      const scrollMargin = scrollElement
        ? rect.top - scrollElement.getBoundingClientRect().top + scrollElement.scrollTop
        : rect.top + window.scrollY;
      const next = {
        width: rect.width,
        scrollMargin: Math.round(scrollMargin),
        headerHeight: headerRef.current?.offsetHeight ?? 0,
      };
      setMetrics((prev) =>
        prev.width === next.width &&
        prev.scrollMargin === next.scrollMargin &&
        prev.headerHeight === next.headerHeight
          ? prev
          : next,
      );
    };

    // Сетка, хедер и всё содержимое выше (карта, альбомы) могут менять размер.
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(scrollElement ?? document.body);
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, [containerRef, headerRef, scrollElement]);

  return metrics;
};

type GridVirtualizer = Virtualizer<Window, Element> | Virtualizer<HTMLElement, Element>;

interface GridBodyProps extends Omit<VirtualPhotoGridProps, "headerRef"> {
  readonly virtualizer: GridVirtualizer;
  readonly containerRef: RefObject<HTMLDivElement | null>;
  readonly metrics: GridMetrics;
  readonly rowHeight: number;
  readonly rows: number;
  readonly withScrubber: boolean;
}

const GridBody = ({
  virtualizer,
  containerRef,
  metrics,
  rowHeight,
  rows,
  count,
  getItem,
  sections,
  onRangeChange,
  onTopIndexChange,
  withScrubber,
}: GridBodyProps) => {
  const items = virtualizer.getVirtualItems();
  const firstRow = items[0]?.index ?? 0;
  const lastRow = items[items.length - 1]?.index ?? 0;

  // Видимый диапазон (с запасом) → лента грузит только нужные страницы.
  useEffect(() => {
    onRangeChange?.(firstRow * COLUMNS, Math.min(count, (lastRow + 1) * COLUMNS));
  }, [firstRow, lastRow, count, onRangeChange]);

  // Верхняя видимая строка под хедером — по смещению, без замеров DOM.
  const scrollOffset = virtualizer.scrollOffset ?? 0;
  const topRow =
    rowHeight > 0
      ? Math.min(
          Math.max(0, rows - 1),
          Math.max(0, Math.floor((scrollOffset - metrics.scrollMargin + metrics.headerHeight) / rowHeight)),
        )
      : 0;

  useEffect(() => {
    onTopIndexChange(topRow * COLUMNS);
  }, [topRow, onTopIndexChange]);

  const totalSize = virtualizer.getTotalSize();
  const viewportHeight = window.innerHeight;
  const showScrubber = withScrubber && totalSize > viewportHeight * SCRUBBER_MIN_SCREENS;

  const scrollTo = useCallback(
    (offset: number) => virtualizer.scrollToOffset(offset),
    [virtualizer],
  );

  return (
    <>
      <Container ref={containerRef} style={{ height: totalSize }}>
        {items.map((row) => (
          <Row
            key={row.key}
            style={{
              height: rowHeight,
              transform: `translateY(${row.start - metrics.scrollMargin}px)`,
            }}
          >
            {Array.from({ length: COLUMNS }, (_, col) => {
              const index = row.index * COLUMNS + col;
              return index < count ? (
                <PhotoCell key={col} item={getItem(index)} index={index} />
              ) : (
                <div key={col} />
              );
            })}
          </Row>
        ))}
      </Container>
      {showScrubber && (
        <GalleryScrubber
          scrollOffset={scrollOffset}
          scrollMargin={metrics.scrollMargin}
          contentHeight={totalSize}
          viewportHeight={viewportHeight}
          headerHeight={metrics.headerHeight}
          isScrolling={virtualizer.isScrolling}
          count={count}
          sections={sections}
          onScrollTo={scrollTo}
        />
      )}
    </>
  );
};

/** Размер строки: квадратная ячейка + зазор. */
const useRowHeight = (width: number) => {
  const theme = useTheme();
  const gap = parseFloat(theme.spacing(0.25));
  const cell = width > 0 ? (width - gap * (COLUMNS - 1)) / COLUMNS : 0;
  return cell > 0 ? cell + gap : 0;
};

const WindowGrid = (props: VirtualPhotoGridProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const metrics = useGridMetrics(containerRef, props.headerRef, null);
  const rowHeight = useRowHeight(metrics.width);
  const rows = Math.ceil(props.count / COLUMNS);

  const virtualizer = useWindowVirtualizer({
    // Пока ширина не измерена, строк нет: иначе при высоте 1px отрисовались бы все.
    count: rowHeight > 0 ? rows : 0,
    estimateSize: () => rowHeight || 1,
    overscan: OVERSCAN_ROWS,
    scrollMargin: metrics.scrollMargin,
  });

  useEffect(() => {
    virtualizer.measure();
  }, [virtualizer, rowHeight]);

  return (
    <GridBody
      {...props}
      virtualizer={virtualizer}
      containerRef={containerRef}
      metrics={metrics}
      rowHeight={rowHeight}
      rows={rows}
      withScrubber
    />
  );
};

const ElementGrid = ({
  scrollElement,
  ...props
}: VirtualPhotoGridProps & { readonly scrollElement: HTMLElement }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const metrics = useGridMetrics(containerRef, props.headerRef, scrollElement);
  const rowHeight = useRowHeight(metrics.width);
  const rows = Math.ceil(props.count / COLUMNS);

  const virtualizer = useVirtualizer({
    count: rowHeight > 0 ? rows : 0,
    getScrollElement: () => scrollElement,
    estimateSize: () => rowHeight || 1,
    overscan: OVERSCAN_ROWS,
    scrollMargin: metrics.scrollMargin,
  });

  useEffect(() => {
    virtualizer.measure();
  }, [virtualizer, rowHeight]);

  return (
    <GridBody
      {...props}
      virtualizer={virtualizer}
      containerRef={containerRef}
      metrics={metrics}
      rowHeight={rowHeight}
      rows={rows}
      withScrubber={false}
    />
  );
};

/**
 * Виртуальная сетка 3×N: в DOM только видимые строки и запас.
 * Прокручивается окно (страницы) или ближайший прокручиваемый предок (модалка).
 */
export const VirtualPhotoGrid = (props: VirtualPhotoGridProps) => {
  // undefined — ещё не знаем, null — окно, элемент — свой контейнер прокрутки.
  const [scrollElement, setScrollElement] = useState<HTMLElement | null | undefined>(undefined);
  const probeRef = useCallback((element: HTMLDivElement | null) => {
    if (element) setScrollElement(findScrollParent(element));
  }, []);

  if (scrollElement === undefined) return <Probe ref={probeRef} />;
  return scrollElement ? (
    <ElementGrid {...props} scrollElement={scrollElement} />
  ) : (
    <WindowGrid {...props} />
  );
};
