import type { UserAgent } from "@smithy/types";
import { platform, release } from "node:os";
import { afterEach, beforeEach, describe, expect, test as it, vi } from "vitest";

import type { PreviouslyResolved } from "./defaultUserAgent";
import { createDefaultUserAgentProvider } from "./defaultUserAgent";
import { getRuntimeUserAgentPair } from "./getRuntimeUserAgentPair";
import { isCrtAvailable } from "./is-crt-available";

vi.mock("os");
vi.mock("./getRuntimeUserAgentPair");
vi.mock("./is-crt-available");

const validateUserAgent = (userAgent: UserAgent, expected: UserAgent) => {
  for (const pair of expected) {
    expect(userAgent).toContainEqual(pair);
  }
  expect(userAgent.length).toBe(expected.length);
};

describe("createDefaultUserAgentProvider", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.mocked(platform).mockReturnValue("darwin");
    vi.mocked(release).mockReturnValue("19.6.0");
    vi.mocked(getRuntimeUserAgentPair).mockReturnValue(["md/nodejs", "20.0.0"]);
    vi.mocked(isCrtAvailable).mockReturnValue(null);
    delete process.env.AWS_EXECUTION_ENV;
  });

  afterEach(() => {
    vi.clearAllMocks();
    process.env = originalEnv;
  });

  const basicUserAgent: UserAgent = [
    ["aws-sdk-js", "0.1.0"],
    ["ua", "2.1"],
    ["api/s3", "0.1.0"],
    ["os/darwin", "19.6.0"],
    ["lang/js"],
    ["md/nodejs", "20.0.0"],
  ];

  const mockConfig: PreviouslyResolved = {
    userAgentAppId: vi.fn().mockResolvedValue(undefined),
  };

  it("should return basic node default user agent", async () => {
    const userAgentProvider = createDefaultUserAgentProvider({ serviceId: "s3", clientVersion: "0.1.0" });
    const userAgent = await userAgentProvider(mockConfig);
    validateUserAgent(userAgent, basicUserAgent);
  });

  it("should set crt available key if aws-crt is available in runtime", async () => {
    vi.mocked(isCrtAvailable).mockReturnValue(["md/crt-avail"]);
    const userAgentProvider = createDefaultUserAgentProvider({ serviceId: "s3", clientVersion: "0.1.0" });
    const userAgent = await userAgentProvider(mockConfig);
    expect(userAgent).toContainEqual(["md/crt-avail"]);
  });

  it("should skip api version if service id is not supplied", async () => {
    const userAgentProvider = createDefaultUserAgentProvider({ serviceId: undefined, clientVersion: "0.1.0" });
    const userAgent = await userAgentProvider(mockConfig);
    validateUserAgent(
      userAgent,
      basicUserAgent.filter((pair) => pair[0] !== "api/s3")
    );
  });

  describe("env", () => {
    beforeEach(() => {
      process.env.AWS_EXECUTION_ENV = "lambda";
    });

    it("should add AWS_EXECUTION_ENV", async () => {
      const userAgentProvider = createDefaultUserAgentProvider({ serviceId: "s3", clientVersion: "0.1.0" });
      const userAgent = await userAgentProvider(mockConfig);
      const expectedUserAgent: UserAgent = [...basicUserAgent, ["exec-env/lambda"]];
      validateUserAgent(userAgent, expectedUserAgent);
    });
  });

  it("should add app id if available", async () => {
    const appId = "appId12345";
    const configWithAppId: PreviouslyResolved = {
      userAgentAppId: vi.fn().mockResolvedValue(appId),
    };
    const userAgentProvider = createDefaultUserAgentProvider({ serviceId: "s3", clientVersion: "0.1.0" });
    const userAgent = await userAgentProvider(configWithAppId);
    const expectedUserAgent: UserAgent = [...basicUserAgent, [`app/${appId}`]];
    validateUserAgent(userAgent, expectedUserAgent);
  });
  describe("repeated calls", () => {
    it("returns the same array while crt availability, execution env and app id do not change", async () => {
      const userAgentProvider = createDefaultUserAgentProvider({ serviceId: "s3", clientVersion: "0.1.0" });
      const first = await userAgentProvider(mockConfig);
      expect(await userAgentProvider(mockConfig)).toBe(first);
    });

    it("returns a new array when the app id changes", async () => {
      const userAgentProvider = createDefaultUserAgentProvider({ serviceId: "s3", clientVersion: "0.1.0" });
      const first = await userAgentProvider(mockConfig);
      const second = await userAgentProvider({ userAgentAppId: vi.fn().mockResolvedValue("appId12345") });
      expect(second).not.toBe(first);
      expect(second).toContainEqual(["app/appId12345"]);
    });

    it("returns a new array when AWS_EXECUTION_ENV changes", async () => {
      const userAgentProvider = createDefaultUserAgentProvider({ serviceId: "s3", clientVersion: "0.1.0" });
      const first = await userAgentProvider(mockConfig);
      process.env.AWS_EXECUTION_ENV = "lambda";
      const second = await userAgentProvider(mockConfig);
      expect(second).not.toBe(first);
      expect(second).toContainEqual(["exec-env/lambda"]);
    });
  });
});
