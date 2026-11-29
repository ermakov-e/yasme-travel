import { useEffect, useState, type RefObject } from "react";

/**
 * true, когда sticky-элемент прилип к верху экрана.
 * `sentinelRef` — элемент нулевой высоты прямо перед sticky-хедером:
 * как только он ушёл за верхнюю границу, хедер закреплён.
 */
export const useIsStuck = (
  sentinelRef: RefObject<HTMLElement | null>,
  enabled: boolean,
): boolean => {
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!enabled || !sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinelRef, enabled]);

  return enabled && isStuck;
};
