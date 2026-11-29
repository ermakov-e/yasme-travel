import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Alert } from "@mui/material";

import { useAppDispatch, useAppSelector } from "@app/hooks";
import { closeModal } from "@features/ui";
import { useCreateAlbumMutation } from "@features/albums";
import { Modal } from "@shared/ui/modal";
import { WizardHeader } from "@shared/ui/WizardHeader";
import { WizardActions } from "@shared/ui/WizardActions";

import { StepAlbumInfo } from "./steps/StepAlbumInfo";
import { StepAlbumLocation } from "./steps/StepAlbumLocation";
import { StepAlbumPhotos } from "./steps/StepAlbumPhotos";
import { addAlbumSchema, type AddAlbumFormData } from "./model/form";

// @spec photos-002

const TOTAL_STEPS = 3;
const STEP_TITLES = ["Новый альбом", "Место", "Фотографии"];

const DEFAULT_VALUES: Partial<AddAlbumFormData> = {
  name: "",
  cover: null,
  location: undefined,
};

export const AddAlbumModal = () => {
  const dispatch = useAppDispatch();
  const { activeModal, modalPayload } = useAppSelector((state) => state.modal);
  const isOpen = activeModal === "add-album";
  const groupId = typeof modalPayload?.groupId === "string" ? modalPayload.groupId : null;

  const [step, setStep] = useState(1);
  const [albumId, setAlbumId] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);
  const [createAlbum, { isLoading: isCreating }] = useCreateAlbumMutation();

  const {
    control,
    handleSubmit,
    trigger,
    reset,
    formState: { errors },
  } = useForm<AddAlbumFormData>({
    resolver: yupResolver(addAlbumSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const handleClose = () => {
    dispatch(closeModal());
    reset(DEFAULT_VALUES);
    setStep(1);
    setAlbumId(null);
    setCreateError(null);
  };

  const create = handleSubmit(async (data) => {
    if (!groupId || !data.cover) return;
    setCreateError(null);
    try {
      const album = await createAlbum({
        groupId,
        name: data.name.trim(),
        location: data.location,
        cover: data.cover.file,
      }).unwrap();
      setAlbumId(album.id);
      setStep(3);
    } catch {
      setCreateError("Не удалось создать альбом. Попробуйте ещё раз.");
    }
  });

  const handleNext = async () => {
    if (step === 1) {
      if (await trigger(["name", "cover"])) setStep(2);
      return;
    }
    if (step === 2) await create();
  };

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      title={
        <WizardHeader
          title={STEP_TITLES[step - 1]}
          step={step}
          totalSteps={TOTAL_STEPS}
          onBack={step === 2 ? () => setStep(1) : undefined}
        />
      }
      actions={
        <WizardActions
          isLastStep={step === TOTAL_STEPS}
          isSubmitting={false}
          isNextDisabled={isCreating}
          nextLabel={step === 2 && isCreating ? "Создаём…" : "Далее"}
          submitLabel="Готово"
          showCancel={step !== TOTAL_STEPS}
          onNext={handleNext}
          onClose={handleClose}
          onSubmit={handleClose}
        />
      }
    >
      <form onSubmit={(event) => event.preventDefault()}>
        {step === 1 && <StepAlbumInfo control={control} errors={errors} />}
        {step === 2 && (
          <>
            {createError && <Alert severity="error">{createError}</Alert>}
            <StepAlbumLocation control={control} errors={errors} />
          </>
        )}
      </form>
      {step === 3 && groupId && albumId && (
        <StepAlbumPhotos groupId={groupId} albumId={albumId} />
      )}
    </Modal>
  );
};
