import { HttpRequest } from "@smithy/core/protocols";
import { beforeEach, describe, expect, test as it, vi } from "vitest";

import { addExpectContinueMiddleware } from "./middleware-expect-continue";

describe("addExpectContinueMiddleware", () => {
  const mockNextHandler = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("sets the Expect header to 100-continue if there is a request body in node runtime", async () => {
    const handler = addExpectContinueMiddleware({ runtime: "node", expectContinueHeader: true })(
      mockNextHandler,
      {} as any
    );
    await handler({
      input: {},
      request: new HttpRequest({
        body: "foo",
        headers: {},
      }),
    });

    const { calls } = (mockNextHandler as any).mock;
    expect(calls.length).toBe(1);
    const { request } = mockNextHandler.mock.calls[0][0];
    expect(request.headers["Expect"]).toBe("100-continue");
  });

  it("does not set the Expect header to 100-continue if there is no request body in node runtime", async () => {
    const handler = addExpectContinueMiddleware({ runtime: "node", expectContinueHeader: true })(
      mockNextHandler,
      {} as any
    );
    await handler({
      input: {},
      request: new HttpRequest({
        headers: {},
      }),
    });

    const { calls } = (mockNextHandler as any).mock;
    expect(calls.length).toBe(1);
    const { request } = mockNextHandler.mock.calls[0][0];
    expect(request.headers["Expect"]).toBeUndefined();
  });

  it("does not set the Expect header to 100-continue for browser runtime", async () => {
    const handler = addExpectContinueMiddleware({ runtime: "browser", expectContinueHeader: true })(
      mockNextHandler,
      {} as any
    );
    await handler({
      input: {},
      request: new HttpRequest({
        body: "foo",
        headers: {},
      }),
    });

    const { calls } = (mockNextHandler as any).mock;
    expect(calls.length).toBe(1);
    const { request } = mockNextHandler.mock.calls[0][0];
    expect(request.headers["Expect"]).toBeUndefined();
  });

  describe("numeric threshold", () => {
    const run = async (bodyLengthChecker: any, headers: Record<string, string> = {}) => {
      const next = vi.fn(async (args: any) => args);
      const handler = addExpectContinueMiddleware({
        runtime: "node",
        expectContinueHeader: 4,
        bodyLengthChecker,
      })(next, {} as any);
      await handler({
        input: {},
        request: new HttpRequest({ body: "foo", headers }),
      } as any);
      return next.mock.calls[0][0].request.headers["Expect"];
    };

    it("sets the header for unmeasurable payloads without content-length", async () => {
      expect(await run(() => undefined)).toBe("100-continue");
    });

    it("sets the header when the measured body length meets the threshold", async () => {
      expect(await run(() => 5)).toBe("100-continue");
    });

    it("does not set the header when the measured body length is below the threshold", async () => {
      expect(await run(() => 3)).toBeUndefined();
    });

    it("prefers content-length over the body length checker", async () => {
      expect(await run(() => 0, { "content-length": "10" })).toBe("100-continue");
      expect(await run(() => 100, { "content-length": "2" })).toBeUndefined();
    });

    it("falls through to the body length checker for invalid content-length", async () => {
      expect(await run(() => undefined, { "content-length": "abc" })).toBe("100-continue");
      expect(await run(() => 3, { "content-length": "abc" })).toBeUndefined();
    });

    it("sets the header when the body length checker throws", async () => {
      expect(
        await run(() => {
          throw new Error("unmeasurable");
        })
      ).toBe("100-continue");
    });
  });
});
