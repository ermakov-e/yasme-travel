import * as yup from "yup";

import type { GroupLocation } from "@entities";

export interface AddAlbumFormData {
  name: string;
  cover: { file: File; preview: string } | null;
  location: GroupLocation;
}

export const addAlbumSchema = yup.object({
  name: yup.string().trim().required("Обязательно").min(2, "Минимум 2 символа"),
  cover: yup
    .object({
      file: yup.mixed<File>().required(),
      preview: yup.string().required(),
    })
    .nullable()
    .test("required", "Добавьте обложку", (value) => Boolean(value)),
  location: yup
    .object({
      lat: yup.number().required(),
      lng: yup.number().required(),
      address: yup.string(),
    })
    .required("Укажите место"),
});
