import { css } from "styled-components";

// @spec platform-006

/**
 * Стеклянная поверхность для панелей поверх контента (таббар, sticky-хедеры):
 * полупрозрачный фон с размытием того, что под ним.
 * Без поддержки backdrop-filter — сплошной фон.
 */
export const glassSurface = css`
  background-color: ${({ theme }) => theme.colors.background.paper};

  @supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    background-color: ${({ theme }) => theme.glass.background};
    backdrop-filter: ${({ theme }) => theme.glass.backdropFilter};
    -webkit-backdrop-filter: ${({ theme }) => theme.glass.backdropFilter};
  }
`;
