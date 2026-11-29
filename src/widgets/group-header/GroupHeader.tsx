import styled from "styled-components";
import { Skeleton } from "@mui/material";

import type { Group } from "@entities";
import { AddIconButton } from "@shared/ui/AddIconButton";
import { glassSurface } from "@shared/ui/glass";
import { SkeletonAvatar } from "@shared/ui/SkeletonAvatar";
import { SkeletonImage } from "@shared/ui/SkeletonImage";
import { pluralize } from "@shared/lib";

// @spec groups-003
// @spec platform-006
// @spec platform-007

const MAX_AVATARS = 3;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.25)};
  padding: ${({ theme }) => theme.spacing(1)} ${({ theme }) => theme.spacing(2)};
  border-bottom: ${({ theme }) => theme.glass.hairline};
  ${glassSurface}
`;

const Cover = styled(SkeletonImage)`
  width: ${({ theme }) => theme.spacing(5)};
  height: ${({ theme }) => theme.spacing(5)};
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.borderRadius.md};
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.25)};
  flex: 1;
  min-width: 0;
`;

const Name = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.text.primary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const MembersRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.75)};
  min-width: 0;
`;

const Avatars = styled.div`
  display: flex;
  flex-shrink: 0;

  & > * + * {
    margin-left: -${({ theme }) => theme.spacing(0.75)};
  }
`;

const MemberAvatar = styled(SkeletonAvatar)`
  && {
    width: ${({ theme }) => theme.spacing(2.5)};
    height: ${({ theme }) => theme.spacing(2.5)};
    border: 1.5px solid ${({ theme }) => theme.colors.background.paper};
  }
`;

const MembersCaption = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.grey[500]};
  white-space: nowrap;
`;

interface GroupHeaderProps {
  readonly group: Group;
  readonly onAddAlbum: () => void;
}

export const GroupHeader = ({ group, onAddAlbum }: GroupHeaderProps) => {
  const count = group.members.length;

  return (
    <Header>
      <Cover src={group.coverImage} loading="eager" />
      <Info>
        <Name>{group.name}</Name>
        {count > 0 && (
          <MembersRow>
            <Avatars aria-hidden>
              {group.members.slice(0, MAX_AVATARS).map((member) => (
                <MemberAvatar key={member.id} src={member.avatar} alt="" />
              ))}
            </Avatars>
            <MembersCaption>
              {count} {pluralize(count, ["участник", "участника", "участников"])}
            </MembersCaption>
          </MembersRow>
        )}
      </Info>
      <AddIconButton onClick={onAddAlbum} label="Добавить альбом" size="small" />
    </Header>
  );
};

const CoverSkeleton = styled(Skeleton)`
  && {
    width: ${({ theme }) => theme.spacing(5)};
    height: ${({ theme }) => theme.spacing(5)};
    flex-shrink: 0;
    border-radius: ${({ theme }) => theme.borderRadius.md};
  }
`;

const NameSkeleton = styled(Skeleton)`
  && {
    width: 55%;
    font-size: 1rem;
  }
`;

const CaptionSkeleton = styled(Skeleton)`
  && {
    width: 35%;
    font-size: 0.75rem;
  }
`;

const ButtonSkeleton = styled(Skeleton)`
  && {
    width: ${({ theme }) => theme.spacing(3.75)};
    height: ${({ theme }) => theme.spacing(3.75)};
    flex-shrink: 0;
  }
`;

/** Скелетон хедера той же высоты: обложка, название, строка участников. */
export const GroupHeaderSkeleton = () => (
  <Header aria-hidden>
    <CoverSkeleton variant="rectangular" animation="wave" />
    <Info>
      <NameSkeleton variant="text" />
      <CaptionSkeleton variant="text" />
    </Info>
    <ButtonSkeleton variant="circular" />
  </Header>
);
