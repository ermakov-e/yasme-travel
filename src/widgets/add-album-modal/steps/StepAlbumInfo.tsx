import { Controller } from "react-hook-form";
import type { Control, FieldErrors } from "react-hook-form";
import { TextField } from "@mui/material";
import styled from "styled-components";

import { ImageUploader } from "@shared/ui/ImageUploader";

import type { AddAlbumFormData } from "../model/form";

const StepContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(3)};
`;

const CoverCenter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.5)};
  padding: ${({ theme }) => theme.spacing(1)} ${({ theme }) => theme.spacing(0)};
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.75)};
`;

const FieldLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const ErrorText = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.error};
`;

interface StepAlbumInfoProps {
  control: Control<AddAlbumFormData>;
  errors: FieldErrors<AddAlbumFormData>;
}

export const StepAlbumInfo = ({ control, errors }: StepAlbumInfoProps) => (
  <StepContent>
    <Controller
      name="cover"
      control={control}
      render={({ field }) => (
        <CoverCenter>
          <ImageUploader value={field.value ?? null} onChange={field.onChange} />
          {errors.cover && <ErrorText>{errors.cover.message}</ErrorText>}
        </CoverCenter>
      )}
    />

    <FieldGroup>
      <FieldLabel htmlFor="album-name">Название альбома</FieldLabel>
      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            id="album-name"
            placeholder="Например, «Первый день»"
            fullWidth
            size="small"
            error={!!errors.name}
            helperText={errors.name?.message}
            autoComplete="off"
          />
        )}
      />
    </FieldGroup>
  </StepContent>
);
