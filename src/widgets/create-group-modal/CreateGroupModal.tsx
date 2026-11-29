import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAppDispatch, useAppSelector } from "@app/hooks";
import { closeModal } from "@features/ui/modalSlice";
import { useGetFriendsQuery, useCreateGroupMutation } from "@features/groups";
import { Modal } from "@shared/ui/modal";
import { WizardHeader } from "@shared/ui/WizardHeader";
import { WizardActions } from "@shared/ui/WizardActions";

import { StepBasicInfo } from "./steps/StepBasicInfo";
import { StepLocation } from "./steps/StepLocation";
import { StepMembers } from "./steps/StepMembers";
import type { CreateGroupFormData } from "./types";
import { createGroupSchema } from "./validation";

// @spec groups-002

const TOTAL_STEPS = 3;

const STEP_TITLES = ["Новая история", "Место встречи", "Участники"];

export const CreateGroupModal = () => {
  const dispatch = useAppDispatch();
  const { activeModal } = useAppSelector((state) => state.modal);
  const isOpen = activeModal === "create-group";

  const [step, setStep] = useState(1);
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);

  const { data: friends = [], isLoading: isFriendsLoading } = useGetFriendsQuery(undefined, {
    skip: !isOpen,
  });
  const [createGroup] = useCreateGroupMutation();

  const {
    control,
    handleSubmit,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateGroupFormData>({
    resolver: yupResolver(createGroupSchema),
    defaultValues: {
      name: "",
      coverImage: null,
      location: undefined,
      members: [],
    },
    mode: "onTouched",
  });

  const handleClose = () => {
    dispatch(closeModal());
    reset();
    setSelectedFriends([]);
    setStep(1);
  };

  const handleNext = async () => {
    const fields: (keyof CreateGroupFormData)[] =
      step === 1 ? ["name", "coverImage"] : ["location"];
    const valid = await trigger(fields);
    if (valid) setStep((s) => s + 1);
  };

  const onSubmit = async (data: CreateGroupFormData) => {
    await createGroup({
      name: data.name,
      location: data.location,
      memberIds: selectedFriends,
    }).unwrap();
    handleClose();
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
          onBack={() => setStep((s) => s - 1)}
        />
      }
      actions={
        <WizardActions
          isLastStep={step === TOTAL_STEPS}
          isSubmitting={isSubmitting}
          onNext={handleNext}
          onClose={handleClose}
          onSubmit={handleSubmit(onSubmit)}
        />
      }
    >
      <form>
        {step === 1 && <StepBasicInfo control={control} errors={errors} />}
        {step === 2 && <StepLocation control={control} errors={errors} />}
        {step === 3 && (
          <StepMembers
            friends={friends}
            selectedIds={selectedFriends}
            isLoading={isFriendsLoading}
            onToggle={(id) =>
              setSelectedFriends((prev) =>
                prev.includes(id)
                  ? prev.filter((f) => f !== id)
                  : [...prev, id],
              )
            }
          />
        )}
      </form>
    </Modal>
  );
};
