const dayFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const monthFormatter = new Intl.DateTimeFormat("ru-RU", {
  month: "long",
  year: "numeric",
});

const stripYearSuffix = (value: string) => value.replace(/\s?г\.$/, "");

/** «12 ноября 2026 г.» → «12 ноября 2026» */
export const formatPhotoDate = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return stripYearSuffix(dayFormatter.format(date));
};

/** «2026-11» → «ноябрь 2026» */
export const formatPhotoMonth = (month: string): string => {
  const [year, monthNumber] = month.split("-").map(Number);
  if (!year || !monthNumber) return "";
  return stripYearSuffix(monthFormatter.format(new Date(Date.UTC(year, monthNumber - 1, 15))));
};
