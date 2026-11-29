import styled from "styled-components";
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { GroupsList } from "@widgets/groups-list";
import { useAppDispatch } from "@app/hooks";
import { openModal } from "@features/ui/modalSlice";
import { useGetGroupsQuery } from "@features/groups";
import { Loading, PageTitle } from "@shared/ui";

// @spec groups-001
// @spec groups-004

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(2)};
`;

export const GroupsPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { data: groups = [], isLoading, isError } = useGetGroupsQuery();

  const handleGroupClick = (groupId: string) => {
    navigate(`/groups/${groupId}`);
  };

  const handleCreateGroup = () => {
    dispatch(openModal({ name: "create-group" }));
  };

  return (
    <PageContainer>
      <PageTitle lead="Здесь живут ваши" title="общие истории" />
      {isLoading && <Loading message="Загружаем истории..." />}
      {isError && (
        <Typography color="error">Не удалось загрузить истории</Typography>
      )}
      {!isLoading && !isError && (
        <GroupsList
          groups={groups}
          onGroupClick={handleGroupClick}
          onCreate={handleCreateGroup}
        />
      )}
    </PageContainer>
  );
};
