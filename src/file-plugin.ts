import type { FilePickerInput, FilePickerSettings, FilePickerValue } from "./types";

// leva strips its own options (onChange, label, disabled, ...) before calling
// normalize, and passes `undefined` when nothing else is left.
export function normalize(input?: FilePickerInput): {
  value: FilePickerValue;
  settings: FilePickerSettings;
} {
  return { value: undefined, settings: { accept: input?.accept } };
}

export function sanitize(value: unknown): FilePickerValue {
  if (value === undefined || value instanceof File) return value;
  throw new Error("Invalid file picker value: expected a File or undefined.");
}
