import { useEffect, useState, type RefObject } from "react";

export const PHOTO_DATE_ATTRIBUTE = "data-photo-date";

/**
 * Возвращает дату самой верхней ячейки сетки, которая видна под хедером.
 * Слушает прокрутку любого контейнера (capture), поэтому работает
 * и на странице, и внутри модалки.
 */
export const useTopVisibleDate = (
  gridRef: RefObject<HTMLElement | null>,
  headerRef: RefObject<HTMLElement | null>,
  deps: unknown,
): string | null => {
  const [date, setDate] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const grid = gridRef.current;
      if (!grid) return;

      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
      const cells = grid.querySelectorAll<HTMLElement>(`[${PHOTO_DATE_ATTRIBUTE}]`);

      let next: string | null = null;
      for (const cell of cells) {
        if (cell.getBoundingClientRect().bottom > headerBottom + 1) {
          next = cell.getAttribute(PHOTO_DATE_ATTRIBUTE);
          break;
        }
      }
      setDate(next);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    document.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
    };
  }, [gridRef, headerRef, deps]);

  return date;
};
