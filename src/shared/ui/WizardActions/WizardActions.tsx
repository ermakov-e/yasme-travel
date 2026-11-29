import styled from "styled-components";

import { Button } from "../Button/Button";

const ActionsRow = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    flex-direction: row-reverse;
  }
`;

export interface WizardActionsProps {
  isLastStep: boolean;
  isSubmitting: boolean;
  onNext: () => void;
  onClose: () => void;
  onSubmit: () => void;
  submitLabel?: string;
  nextLabel?: string;
  /** Блокирует «Далее», например пока идёт запрос. */
  isNextDisabled?: boolean;
  showCancel?: boolean;
}

export const WizardActions = ({
  isLastStep,
  isSubmitting,
  onNext,
  onClose,
  onSubmit,
  submitLabel = "Создать историю",
  nextLabel = "Далее",
  isNextDisabled = false,
  showCancel = true,
}: WizardActionsProps) => (
  <ActionsRow>
    {showCancel && (
      <Button
        type="button"
        variant="ghost"
        fullWidth
        size="small"
        onClick={onClose}
      >
        Отмена
      </Button>
    )}
    {isLastStep ? (
      <Button
        type="button"
        variant="primary"
        size="small"
        fullWidth
        disabled={isSubmitting}
        onClick={onSubmit}
      >
        {submitLabel}
      </Button>
    ) : (
      <Button
        type="button"
        variant="primary"
        fullWidth
        disabled={isNextDisabled}
        onClick={onNext}
      >
        {nextLabel}
      </Button>
    )}
  </ActionsRow>
);
