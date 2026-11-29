import { useCallback, useRef, type ChangeEvent } from "react";

interface UseFilePickerOptions {
  accept?: string;
  multiple?: boolean;
  onSelect: (files: File[]) => void;
}

/**
 * Скрытый `<input type="file">` и функция открытия системного выбора файлов.
 * `input` нужно отрендерить в компоненте.
 */
export const useFilePicker = ({ accept, multiple = false, onSelect }: UseFilePickerOptions) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const open = useCallback(() => inputRef.current?.click(), []);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length > 0) onSelect(files);
  };

  const input = (
    <input
      ref={inputRef}
      type="file"
      hidden
      accept={accept}
      multiple={multiple}
      onChange={handleChange}
    />
  );

  return { open, input };
};
