import type { Accept } from "react-dropzone";

/** Argument passed to `filePicker(...)`, on top of leva's own input options (`onChange`, `label`, `disabled`, ...). */
export type FilePickerInput = {
  /** react-dropzone accept map, e.g. `{ "text/csv": [".csv"] }`. */
  accept?: Accept;
};

export type FilePickerSettings = {
  accept?: Accept;
};

export type FilePickerValue = File | undefined;
