import styled from 'styled-components';
import { AddRounded as AddIcon } from '@mui/icons-material';

import { GroupCard, GroupCardSkeleton } from '@entities';
import type { Group } from '@entities';

// @spec groups-004
// @spec platform-007

const SKELETON_CARDS = 3;

interface GroupsListProps {
  readonly groups: Group[];
  readonly onGroupClick?: (groupId: string) => void;
  readonly onCreate?: () => void;
  readonly onGroupIntent?: (groupId: string) => void;
  readonly isLoading?: boolean;
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing(1.5)};

  ${({ theme }) => theme.breakpoints.up('md')} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${({ theme }) => theme.spacing(2)};
  }
`;

const CreateTile = styled.button`
  aspect-ratio: 4 / 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(1)};
  padding: ${({ theme }) => theme.spacing(1.5)};
  border: 2px dashed ${({ theme }) => theme.colors.border.main};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform ${({ theme }) => theme.transitions.fast},
    border-color ${({ theme }) => theme.transitions.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:active {
    transform: scale(0.98);
  }
`;

const CreateIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.spacing(6)};
  height: ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text.inverse};
  box-shadow: ${({ theme }) => theme.shadows.button};
`;

export const GroupsList = ({
  groups,
  onGroupClick,
  onCreate,
  onGroupIntent,
  isLoading = false,
}: GroupsListProps) => {
  return (
    <Grid>
      {onCreate && (
        <CreateTile type="button" onClick={onCreate}>
          <CreateIcon>
            <AddIcon />
          </CreateIcon>
          Новая история
        </CreateTile>
      )}
      {isLoading
        ? Array.from({ length: SKELETON_CARDS }, (_, i) => <GroupCardSkeleton key={i} />)
        : groups.map((group) => (
            <GroupCard
              key={group.id}
              group={group}
              onClick={onGroupClick}
              onIntent={onGroupIntent}
            />
          ))}
    </Grid>
  );
};
