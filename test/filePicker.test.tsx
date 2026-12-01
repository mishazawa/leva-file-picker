import React from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LevaPanel, useControls, useCreateStore } from "leva";
import { describe, expect, it, vi } from "vitest";
import { filePicker } from "../src";

type Props = Parameters<typeof filePicker>[0];

function Harness({ input, onValue }: { input: Props; onValue?: (v: unknown) => void }) {
  // A fresh store per render keeps tests isolated from leva's global store.
  const store = useCreateStore();
  const values = useControls({ File: filePicker(input) }, { store });
  onValue?.((values as Record<string, unknown>).File);
  return <LevaPanel store={store} fill />;
}

function setup(input: Props, onValue?: (v: unknown) => void) {
  const user = userEvent.setup({ applyAccept: false });
  render(
<Harness input={input} onValue={onValue} />
  );
  return { user, fileInput: () => screen.getByLabelText("File file input") as HTMLInputElement };
}

const csv = () => new File(["a,b"], "data.csv", { type: "text/csv" });

describe("filePicker in a leva panel", () => {
  it("renders an empty drop zone", () => {
    setup({});
    expect(screen.getByText("File")).toBeInTheDocument();
    expect(screen.getByText("click or drop")).toBeInTheDocument();
  });

  it("works with only onChange (no accept)", async () => {
    const onChange = vi.fn();
    const { user, fileInput } = setup({ onChange });
    const file = csv();

    await act(() => user.upload(fileInput(), file));

    await waitFor(() => expect(onChange).toHaveBeenLastCalledWith(file, "File", expect.anything()));
    // Full name stays available on hover when a long name is truncated.
    expect(screen.getByText("data.csv")).toHaveAttribute("title", "data.csv");
  });

  it("returns the file from useControls when there is no onChange", async () => {
    const onValue = vi.fn();
    const { user, fileInput } = setup({}, onValue);
    const file = csv();

    await act(() => user.upload(fileInput(), file));

    await waitFor(() => expect(onValue).toHaveBeenLastCalledWith(file));
  });

  it("rejects files that don't match accept", async () => {
    const onChange = vi.fn();
    const { user, fileInput } = setup({ onChange, accept: { "text/csv": [".csv"] } });

    await act(() => user.upload(fileInput(), new File(["x"], "img.png", { type: "image/png" })));

    expect(onChange).not.toHaveBeenCalledWith(expect.any(File), expect.anything(), expect.anything());
    expect(screen.getByText("click or drop")).toBeInTheDocument();
  });

  it("clears the file with the remove button", async () => {
    const onChange = vi.fn();
    const { user, fileInput } = setup({ onChange, accept: { "text/csv": [".csv"] } });

    await act(() => user.upload(fileInput(), csv()));
    await screen.findByText("data.csv");

    await user.click(screen.getByRole("button", { name: "Remove file" }));

    await waitFor(() => expect(onChange).toHaveBeenLastCalledWith(undefined, "File", expect.anything()));
    expect(screen.getByText("click or drop")).toBeInTheDocument();
  });

  it("does not accept files when disabled", async () => {
    const onChange = vi.fn();
    const { user, fileInput } = setup({ onChange, disabled: true });

    await act(() => user.upload(fileInput(), csv()));

    expect(onChange).not.toHaveBeenCalledWith(expect.any(File), expect.anything(), expect.anything());
  });
});
