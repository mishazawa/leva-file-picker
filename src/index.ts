import { createPlugin } from "leva/plugin";
import { FileComponent } from "./File";
import { normalize, sanitize } from "./file-plugin";
import type { FilePickerInput, FilePickerSettings, FilePickerValue } from "./types";

export const filePicker = createPlugin<FilePickerInput, FilePickerValue, FilePickerSettings>({
  normalize,
  sanitize,
  component: FileComponent,
});

export type { FilePickerInput, FilePickerSettings, FilePickerValue } from "./types";
