import { afterEach, describe, expect, test as it, vi } from "vitest";

import { getCredentialRequestOptions } from "./credentialRequestTimeout";

describe("credential request timeout", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns an abort signal that fails the request after 60 seconds", () => {
    const signal = new AbortController().signal;
    const timeout = vi.spyOn(AbortSignal, "timeout").mockReturnValue(signal);

    expect(getCredentialRequestOptions()).toEqual({ abortSignal: signal });
    expect(timeout).toHaveBeenCalledWith(60_000);
  });

  it("returns a new signal on each call", () => {
    expect(getCredentialRequestOptions()!.abortSignal).not.toBe(getCredentialRequestOptions()!.abortSignal);
  });

  it("returns undefined without AbortSignal.timeout", () => {
    vi.stubGlobal("AbortSignal", {});
    try {
      expect(getCredentialRequestOptions()).toBeUndefined();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("returns undefined when there is no global AbortSignal", () => {
    vi.stubGlobal("AbortSignal", undefined);
    try {
      expect(getCredentialRequestOptions()).toBeUndefined();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
