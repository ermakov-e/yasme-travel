const SCROLLABLE = /(auto|scroll|overlay)/;

/**
 * Ближайший предок, который прокручивается сам (модалка, bottom sheet).
 * null — прокручивается окно.
 */
export const findScrollParent = (element: HTMLElement): HTMLElement | null => {
  let node = element.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    if (SCROLLABLE.test(getComputedStyle(node).overflowY)) return node;
    node = node.parentElement;
  }
  return null;
};
