import styled from "styled-components";
import { Avatar, AvatarGroup } from "@mui/material";

import type { Group } from "@entities";
import { AddIconButton } from "@shared/ui/AddIconButton";

// @spec groups-003

const MAX_AVATARS = 4;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  padding: ${({ theme }) => theme.spacing(1.5)} ${({ theme }) => theme.spacing(2)};
  background-color: ${({ theme }) => theme.colors.background.paper};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const Cover = styled.img`
  width: ${({ theme }) => theme.spacing(7)};
  height: ${({ theme }) => theme.spacing(7)};
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background-color: ${({ theme }) => theme.colors.grey[100]};
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.5)};
  flex: 1;
  min-width: 0;
`;

const Name = styled.h1`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.text.primary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Members = styled(AvatarGroup)`
  && {
    justify-content: flex-end;
    align-self: flex-start;
  }

  & .MuiAvatar-root {
    width: ${({ theme }) => theme.spacing(3)};
    height: ${({ theme }) => theme.spacing(3)};
    font-size: 0.6875rem;
    border: 2px solid ${({ theme }) => theme.colors.background.paper};
  }
`;

interface GroupHeaderProps {
  readonly group: Group;
  readonly onAddAlbum: () => void;
}

export const GroupHeader = ({ group, onAddAlbum }: GroupHeaderProps) => (
  <Header>
    <Cover src={group.coverImage} alt={group.name} />
    <Info>
      <Name>{group.name}</Name>
      {group.members.length > 0 && (
        <Members max={MAX_AVATARS} aria-label={`Участников: ${group.members.length}`}>
          {group.members.map((member) => (
            <Avatar key={member.id} src={member.avatar} alt="" />
          ))}
        </Members>
      )}
    </Info>
    <AddIconButton onClick={onAddAlbum} label="Добавить альбом" />
  </Header>
);
