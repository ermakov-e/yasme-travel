import styled from "styled-components";
import { Avatar } from "@mui/material";
import { LogoutRounded as LogoutIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@app/hooks";
import { logout } from "@features/auth";
import { Button, PageTitle } from "@shared/ui";

// @spec platform-002

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  min-height: 100%;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(2)};
`;

const ProfileCard = styled.section`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  padding: ${({ theme }) => theme.spacing(2)};
  background-color: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.card};
`;

const ProfileAvatar = styled(Avatar)`
  && {
    width: ${({ theme }) => theme.spacing(8)};
    height: ${({ theme }) => theme.spacing(8)};
    font-size: 1.75rem;
    font-weight: 700;
    background-color: ${({ theme }) => theme.colors.primaryBg};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const ProfileName = styled.span`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ProfileEmail = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text.secondary};
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const SettingsPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth", { replace: true });
  };

  return (
    <PageContainer>
      <PageTitle lead="Ваш профиль" title="и настройки" />

      {user && (
        <ProfileCard aria-label="Профиль">
          <ProfileAvatar>{user.name.charAt(0).toUpperCase()}</ProfileAvatar>
          <ProfileInfo>
            <ProfileName>{user.name}</ProfileName>
            <ProfileEmail>{user.email}</ProfileEmail>
          </ProfileInfo>
        </ProfileCard>
      )}

      <Button variant="outline" fullWidth onClick={handleLogout} startIcon={<LogoutIcon />}>
        Выйти
      </Button>
    </PageContainer>
  );
};
