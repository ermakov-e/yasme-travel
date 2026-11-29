import { Skeleton, Typography } from "@mui/material";
import styled from "styled-components";

import type { GroupMember } from "@entities/group";
import { SkeletonAvatar } from "@shared/ui/SkeletonAvatar";

// @spec platform-007

const SKELETON_FRIENDS = 6;

const StepContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const LabelRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${({ theme }) => theme.spacing(0.75)};
`;

const FieldLabel = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const SelectedCount = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const FriendsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(1.5)};
`;

const FriendItem = styled.button<{ $selected: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.5)};
  padding: ${({ theme }) => theme.spacing(0.75)};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 2px solid
    ${({ theme, $selected }) =>
      $selected ? theme.colors.primary : "transparent"};
  background-color: ${({ theme, $selected }) =>
    $selected ? theme.colors.primaryBg : "transparent"};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  position: relative;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

const SelectedBadge = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: #fff;
  line-height: 1;
`;

const FriendName = styled.span`
  max-width: ${({ theme }) => theme.spacing(8)};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.text.primary};
`;

const FriendAvatar = styled(SkeletonAvatar)`
  && {
    width: ${({ theme }) => theme.spacing(6.5)};
    height: ${({ theme }) => theme.spacing(6.5)};
  }
`;

const SkeletonItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.5)};
  padding: ${({ theme }) => theme.spacing(0.75)};
  border: 2px solid transparent;
`;

const AvatarSkeleton = styled(Skeleton)`
  && {
    width: ${({ theme }) => theme.spacing(6.5)};
    height: ${({ theme }) => theme.spacing(6.5)};
  }
`;

const NameSkeleton = styled(Skeleton)`
  && {
    width: ${({ theme }) => theme.spacing(5)};
    font-size: 0.75rem;
  }
`;

interface StepMembersProps {
  friends: GroupMember[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  isLoading?: boolean;
}

export const StepMembers = ({ friends, selectedIds, onToggle, isLoading }: StepMembersProps) => (
  <StepContent>
    <LabelRow>
      <FieldLabel>Друзья</FieldLabel>
      {selectedIds.length > 0 && (
        <SelectedCount>· выбрано {selectedIds.length}</SelectedCount>
      )}
    </LabelRow>

    <FriendsGrid>
      {isLoading &&
        Array.from({ length: SKELETON_FRIENDS }, (_, i) => (
          <SkeletonItem key={i} aria-hidden>
            <AvatarSkeleton variant="circular" animation="wave" />
            <NameSkeleton variant="text" />
          </SkeletonItem>
        ))}
      {friends.map((friend) => {
        const isSelected = selectedIds.includes(friend.id);
        return (
          <FriendItem
            key={friend.id}
            type="button"
            $selected={isSelected}
            onClick={() => onToggle(friend.id)}
            aria-pressed={isSelected}
            aria-label={friend.name}
          >
            <FriendAvatar src={friend.avatar} />
            <FriendName>{friend.name}</FriendName>
            {isSelected && <SelectedBadge>✓</SelectedBadge>}
          </FriendItem>
        );
      })}
    </FriendsGrid>

    <Typography variant="caption" color="text.secondary">
      Вы можете пропустить этот шаг и добавить участников позже
    </Typography>
  </StepContent>
);
