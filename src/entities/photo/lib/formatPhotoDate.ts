const formatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** «12 ноября 2026 г.» → «12 ноября 2026» */
export const formatPhotoDate = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return formatter.format(date).replace(/\s?г\.$/, "");
};
