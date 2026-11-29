import { Controller } from "react-hook-form";
import type { Control, FieldErrors } from "react-hook-form";
import styled from "styled-components";

import { AutocompleteAddress, type AutocompleteAddressProps } from "@shared/ui/AutocompleteAddress";
import { LocationPicker } from "@shared/ui/LocationPicker";

import type { AddAlbumFormData } from "../model/form";

const StepContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const Hint = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const ErrorText = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.error};
`;

interface StepAlbumLocationProps {
  control: Control<AddAlbumFormData>;
  errors: FieldErrors<AddAlbumFormData>;
}

export const StepAlbumLocation = ({ control, errors }: StepAlbumLocationProps) => (
  <StepContent>
    <Hint>Где сделаны фотографии этого альбома — введите адрес или нажмите на карту.</Hint>

    <Controller
      name="location"
      control={control}
      render={({ field }) => {
        const suggestion: AutocompleteAddressProps["value"] = field.value?.address
          ? {
              value: field.value.address,
              label: field.value.address,
              lat: field.value.lat,
              lng: field.value.lng,
            }
          : null;

        return (
          <>
            <AutocompleteAddress
              value={suggestion}
              onChange={(next) =>
                field.onChange(
                  next ? { lat: next.lat, lng: next.lng, address: next.label } : undefined,
                )
              }
            />
            <LocationPicker value={field.value} onChange={field.onChange} />
          </>
        );
      }}
    />

    {errors.location && <ErrorText>{errors.location.message}</ErrorText>}
  </StepContent>
);
