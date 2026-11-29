import styled from "styled-components";
import { IconButton } from "@mui/material";
import { AddRounded as AddIcon } from "@mui/icons-material";

const StyledIconButton = styled(IconButton)`
  && {
    flex-shrink: 0;
    background-color: ${({ theme }) => theme.colors.primaryBg};
    color: ${({ theme }) => theme.colors.primary};
  }

  &&:hover {
    background-color: ${({ theme }) => theme.colors.successLight};
  }
`;

export interface AddIconButtonProps {
  /** Обязательная подпись для скринридеров: у кнопки нет текста. */
  readonly label: string;
  readonly onClick: () => void;
}

/** Круглая кнопка «+» без текста. */
export const AddIconButton = ({ label, onClick }: AddIconButtonProps) => (
  <StyledIconButton onClick={onClick} aria-label={label} title={label}>
    <AddIcon />
  </StyledIconButton>
);
