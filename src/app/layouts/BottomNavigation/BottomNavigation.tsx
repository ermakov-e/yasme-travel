import styled from 'styled-components';
import { BottomNavigation as MuiBottomNavigation, BottomNavigationAction, useMediaQuery } from '@mui/material';
import {
  AutoStories as StoriesIcon,
  AutoStoriesOutlined as StoriesOutlinedIcon,
  People as PeopleIcon,
  PeopleOutline as PeopleOutlinedIcon,
  Settings as SettingsIcon,
  SettingsOutlined as SettingsOutlinedIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

import { glassSurface } from '@shared/ui/glass';

// @spec platform-006

const navItems = [
  { label: 'Истории', icon: <StoriesOutlinedIcon />, activeIcon: <StoriesIcon />, path: '/groups' },
  { label: 'Друзья', icon: <PeopleOutlinedIcon />, activeIcon: <PeopleIcon />, path: '/friends' },
  { label: 'Настройки', icon: <SettingsOutlinedIcon />, activeIcon: <SettingsIcon />, path: '/settings' },
];

const allowedPaths = ['/groups', '/friends', '/settings'];

const NavContainer = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: ${({ theme }) => theme.zIndex.fixed};
  padding-bottom: env(safe-area-inset-bottom);
  border-top: ${({ theme }) => theme.glass.hairline};
  ${glassSurface}
`;

const StyledBottomNavigation = styled(MuiBottomNavigation)`
  && {
    height: ${({ theme }) => theme.sizes.tabBar};
    background-color: transparent;
  }

  & .MuiBottomNavigationAction-root {
    min-width: 0;
    padding: ${({ theme }) => theme.spacing(0.75)} 0 ${({ theme }) => theme.spacing(0.5)};
    gap: ${({ theme }) => theme.spacing(0.25)};
    color: ${({ theme }) => theme.colors.grey[500]};
    transition: color ${({ theme }) => theme.transitions.fast};

    &.Mui-selected {
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  & .MuiSvgIcon-root {
    font-size: 1.5rem;
  }

  & .MuiBottomNavigationAction-label,
  & .MuiBottomNavigationAction-label.Mui-selected {
    font-family: ${({ theme }) => theme.typography.fontFamily};
    font-size: 0.625rem;
    font-weight: 500;
    letter-spacing: 0.01em;
  }
`;

export const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery('(max-width:960px)');

  const isAllowedPath = allowedPaths.some((path) =>
    location.pathname.startsWith(path)
  );

  if (!isMobile || !isAllowedPath) {
    return null;
  }

  const currentValue = navItems.find((item) =>
    location.pathname.startsWith(item.path)
  )?.label ?? 'Истории';

  const handleChange = (_: React.SyntheticEvent, newValue: string) => {
    const item = navItems.find((i) => i.label === newValue);
    if (item) {
      navigate(item.path);
    }
  };

  return (
    <NavContainer aria-label="Основная навигация">
      <StyledBottomNavigation
        value={currentValue}
        onChange={handleChange}
        showLabels
      >
        {navItems.map((item) => (
          <BottomNavigationAction
            key={item.label}
            label={item.label}
            icon={item.label === currentValue ? item.activeIcon : item.icon}
            value={item.label}
            disableRipple
          />
        ))}
      </StyledBottomNavigation>
    </NavContainer>
  );
};
