import styled from "styled-components";
import { useMediaQuery } from "@mui/material";
import { useLocation } from "react-router-dom";

import { ModalProvider } from "@features/ui";

import { BottomNavigation } from "../BottomNavigation";

interface LayoutProps {
  readonly children: React.ReactNode;
}

const allowedPaths = ["/groups", "/friends", "/settings"];

const LayoutContainer = styled.div<{ $hasBottomNav: boolean }>`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background.default};
  /* Высота таббара: контент прокручивается под ним и просвечивает сквозь стекло */
  padding-bottom: ${({ $hasBottomNav, theme }) =>
    $hasBottomNav ? `calc(${theme.sizes.tabBar} + env(safe-area-inset-bottom))` : "0"};
`;

const MainContent = styled.main`
  flex: 1;
  /* Без overflow: иначе main становится контейнером прокрутки и ломает position: sticky на страницах. */
`;

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const isMobile = useMediaQuery("(max-width:960px)");

  const hasBottomNav =
    isMobile && allowedPaths.some((path) => location.pathname.startsWith(path));

  return (
    <LayoutContainer $hasBottomNav={hasBottomNav}>
      <ModalProvider>
        <MainContent>{children}</MainContent>
      </ModalProvider>
      <BottomNavigation />
    </LayoutContainer>
  );
};
