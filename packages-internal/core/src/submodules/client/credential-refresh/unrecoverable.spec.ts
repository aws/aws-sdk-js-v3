import { describe, expect, it } from "vitest";

import {
  isUnrecoverable,
  markUnrecoverable,
  markUnrecoverableStsError,
  UNRECOVERABLE_STS_ERROR_CODES,
} from "./unrecoverable";

describe("markUnrecoverable", () => {
  it("marks an error so the cache recognizes it", () => {
    const error = new Error("run `aws sso login`");

    expect(isUnrecoverable(error)).toBe(false);
    expect(markUnrecoverable(error)).toBe(error);
    expect(isUnrecoverable(error)).toBe(true);
  });

  it("leaves a frozen error alone rather than throwing", () => {
    // Failing to mark only costs a refresh backoff; a TypeError here would replace
    // the provider's message with an unrelated failure.
    const error = Object.freeze(new Error("frozen"));

    expect(() => markUnrecoverable(error)).not.toThrow();
    expect(isUnrecoverable(error)).toBe(false);
  });

  it.each([
    ["null", null],
    ["undefined", undefined],
    ["a string", "not an error"],
  ])("tolerates %s", (_label, thrown) => {
    expect(() => markUnrecoverable(thrown)).not.toThrow();
    expect(isUnrecoverable(thrown)).toBe(false);
  });
});

describe("isUnrecoverable", () => {
  it.each([
    ["a truthy non-boolean", "yes"],
    ["false", false],
    ["undefined", undefined],
  ])("requires the marker to be exactly true, not %s", (_label, value) => {
    expect(isUnrecoverable(Object.assign(new Error("e"), { [Symbol.for("unrecoverable")]: value }))).toBe(false);
  });
});

describe("markUnrecoverableStsError", () => {
  it("lists exactly the error codes the spec names", () => {
    expect(UNRECOVERABLE_STS_ERROR_CODES).toEqual([
      "AccessDenied",
      "IDPRejectedClaim",
      "InvalidIdentityToken",
      "MalformedPolicyDocument",
      "PackedPolicyTooLarge",
      "RegionDisabledException",
    ]);
  });

  it.each([
    ["AccessDenied", "AccessDenied"],
    ["IDPRejectedClaimException", "IDPRejectedClaim"],
    ["InvalidIdentityTokenException", "InvalidIdentityToken"],
    ["MalformedPolicyDocumentException", "MalformedPolicyDocument"],
    ["PackedPolicyTooLargeException", "PackedPolicyTooLarge"],
    ["RegionDisabledException", "RegionDisabledException"],
  ])("marks %s by its Code, %s", (name, code) => {
    const error = Object.assign(new Error("sts said no"), { name, Code: code });

    expect(markUnrecoverableStsError(error)).toBe(error);
    expect(isUnrecoverable(error)).toBe(true);
  });

  it.each([
    ["a throttling error", "Throttling"],
    ["an expired-credentials rejection, which routes through invalidate instead", "ExpiredToken"],
  ])("leaves %s recoverable", (_label, code) => {
    const error = Object.assign(new Error("sts is unwell"), { name: code, Code: code });

    expect(markUnrecoverableStsError(error)).toBe(error);
    expect(isUnrecoverable(error)).toBe(false);
  });

  it("leaves an error without a Code recoverable, even if its name matches", () => {
    // Not an STS service error, e.g. a network failure or an error from a custom role assumer.
    const error = Object.assign(new Error("denied"), { name: "AccessDenied" });

    expect(isUnrecoverable(markUnrecoverableStsError(error))).toBe(false);
  });

  it("returns a thrown non-object unchanged", () => {
    expect(markUnrecoverableStsError(undefined)).toBe(undefined);
  });
});
