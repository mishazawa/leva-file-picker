import React, { useCallback } from "react";
import { Components, useInputContext, type LevaInputProps } from "leva/plugin";
import { useDropzone } from "react-dropzone";
import { DropZone, FileContainer, FileName, Instructions, Remove } from "./StyledFile";
import type { FilePickerSettings, FilePickerValue } from "./types";

const { Label, Row } = Components;

export function FileComponent() {
  const { label, value, onUpdate, disabled, settings } =
    useInputContext<LevaInputProps<FilePickerValue, FilePickerSettings>>();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length) onUpdate(acceptedFiles[0]);
    },
    [onUpdate]
  );

  const clear = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!disabled) onUpdate(undefined);
    },
    [onUpdate, disabled]
  );

  const { getRootProps, getInputProps, isDragAccept } = useDropzone({
    maxFiles: 1,
    multiple: false,
    onDrop,
    disabled,
    accept: settings?.accept,
  });

  return (
    <Row input>
      <Label>{label}</Label>
      <FileContainer fullwidth={!!value}>
        {value ? (
          <>
            <FileName title={value.name}>{value.name}</FileName>
            <Remove role="button" aria-label="Remove file" aria-disabled={disabled} disabled={disabled} onClick={clear} />
          </>
        ) : (
          <DropZone {...getRootProps()} isDragAccept={isDragAccept}>
            <input {...getInputProps()} aria-label={`${label} file input`} />
            <Instructions>{isDragAccept ? "drop file" : "click or drop"}</Instructions>
          </DropZone>
        )}
      </FileContainer>
    </Row>
  );
}
