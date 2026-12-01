import { describe, expect, it } from "vitest";
import { normalize, sanitize } from "../src/file-plugin";

describe("normalize", () => {
  it("handles no input (leva passes undefined when only onChange was given)", () => {
    expect(normalize(undefined)).toEqual({ value: undefined, settings: { accept: undefined } });
  });

  it("moves accept into settings", () => {
    const accept = { "text/csv": [".csv"] };
    expect(normalize({ accept })).toEqual({ value: undefined, settings: { accept } });
  });
});

describe("sanitize", () => {
  it("accepts a File or undefined", () => {
    const file = new File(["a"], "a.txt");
    expect(sanitize(file)).toBe(file);
    expect(sanitize(undefined)).toBeUndefined();
  });

  it("rejects anything else", () => {
    expect(() => sanitize("a.txt")).toThrow();
    expect(() => sanitize(null)).toThrow();
  });
});
