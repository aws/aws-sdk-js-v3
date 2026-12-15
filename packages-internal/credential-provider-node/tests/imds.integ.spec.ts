import { externalDataInterceptor } from "@smithy/core/config";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { homedir } from "node:os";
import { join } from "node:path";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test as it, vi } from "vitest";

import { defaultProvider } from "../src/defaultProvider";

/**
 * A local IMDS. Each credentials request returns a new access key ID that expires `lifetimeMs` from now, unless
 * `failing` is set, in which case IMDS answers with a 500.
 */
const imds = {
  credentialRequests: 0,
  failing: false,
  lifetimeMs: 6 * 3600_000,
};

const ENVIRONMENT = [
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "AWS_SESSION_TOKEN",
  "AWS_PROFILE",
  "AWS_CONFIG_FILE",
  "AWS_SHARED_CREDENTIALS_FILE",
  "AWS_WEB_IDENTITY_TOKEN_FILE",
  "AWS_ROLE_ARN",
  "AWS_CONTAINER_CREDENTIALS_FULL_URI",
  "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
  "AWS_EC2_METADATA_DISABLED",
  "AWS_EC2_METADATA_SERVICE_ENDPOINT",
] as const;

describe("default chain with IMDS credentials", () => {
  let server: Server;
  let savedEnv: Partial<Record<(typeof ENVIRONMENT)[number], string>>;

  beforeAll(async () => {
    server = createServer((request, response) => {
      if (request.method === "PUT" && request.url === "/latest/api/token") {
        response.end("imds-token");
      } else if (request.url === "/latest/meta-data/iam/security-credentials/") {
        response.end("instance-role");
      } else if (request.url === "/latest/meta-data/iam/security-credentials/instance-role") {
        if (imds.failing) {
          response.statusCode = 500;
          response.end();
          return;
        }
        imds.credentialRequests++;
        response.end(
          JSON.stringify({
            Code: "Success",
            AccessKeyId: `IMDS_ACCESS_KEY_${imds.credentialRequests}`,
            SecretAccessKey: "IMDS_SECRET_KEY",
            Token: "IMDS_SESSION_TOKEN",
            Expiration: new Date(Date.now() + imds.lifetimeMs).toISOString(),
          })
        );
      } else {
        response.statusCode = 404;
        response.end();
      }
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  });

  afterAll(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  beforeEach(() => {
    savedEnv = {};
    for (const name of ENVIRONMENT) {
      savedEnv[name] = process.env[name];
      delete process.env[name];
    }
    process.env.AWS_EC2_METADATA_SERVICE_ENDPOINT = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    // No profiles, so the chain moves past fromIni to IMDS.
    externalDataInterceptor.interceptFile(join(homedir(), ".aws", "config"), "");
    externalDataInterceptor.interceptFile(join(homedir(), ".aws", "credentials"), "");
    imds.credentialRequests = 0;
    imds.failing = false;
    imds.lifetimeMs = 6 * 3600_000;
  });

  afterEach(() => {
    for (const name of ENVIRONMENT) {
      if (savedEnv[name] === undefined) {
        delete process.env[name];
      } else {
        process.env[name] = savedEnv[name];
      }
    }
    vi.restoreAllMocks();
  });

  const createProvider = () =>
    defaultProvider() as ReturnType<typeof defaultProvider> & { invalidate(identity: { accessKeyId: string }): void };

  it("calls IMDS once and reuses the cached credentials", async () => {
    const provider = createProvider();

    await expect(provider()).resolves.toMatchObject({ accessKeyId: "IMDS_ACCESS_KEY_1" });
    await expect(provider()).resolves.toMatchObject({ accessKeyId: "IMDS_ACCESS_KEY_1" });

    expect(imds.credentialRequests).toBe(1);
  });

  it("gets new credentials from IMDS after a service rejects the cached ones", async () => {
    const provider = createProvider();
    await provider();

    provider.invalidate({ accessKeyId: "IMDS_ACCESS_KEY_1" });

    await expect(provider()).resolves.toMatchObject({ accessKeyId: "IMDS_ACCESS_KEY_2" });
    expect(imds.credentialRequests).toBe(2);
  });

  it("keeps the cached credentials, without extending their expiration, when IMDS fails during a refresh", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    // Expires in 30 seconds, so the next call is inside the mandatory refresh window.
    imds.lifetimeMs = 30_000;
    const provider = createProvider();
    const first = await provider();
    imds.failing = true;

    const second = await provider();

    expect(second).toMatchObject({ accessKeyId: "IMDS_ACCESS_KEY_1" });
    expect(second.expiration).toEqual(first.expiration);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Credential refresh failed"));
  });
});
