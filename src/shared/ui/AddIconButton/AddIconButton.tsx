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
  /** small — для компактных хедеров. */
  readonly size?: "small" | "medium";
}

/** Круглая кнопка «+» без текста. */
export const AddIconButton = ({ label, onClick, size = "medium" }: AddIconButtonProps) => (
  <StyledIconButton onClick={onClick} aria-label={label} title={label} size={size}>
    <AddIcon fontSize={size} />
  </StyledIconButton>
);
