import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

import { NodeHttpHandler } from "@smithy/node-http-handler";
import { afterAll, afterEach, beforeAll, describe, expect, test as it, vi } from "vitest";

import { getDefaultRoleAssumer, getDefaultRoleAssumerWithWebIdentity } from "./submodules/sts";

describe("STS role assumers on a request handler without a request timeout", () => {
  // Accepts connections and never responds.
  let server: Server;
  let endpoint: string;
  const timeout = AbortSignal.timeout.bind(AbortSignal);

  beforeAll(async () => {
    server = createServer(() => {});
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    endpoint = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  afterAll(async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  });

  // Like the caller client's request handler, which the role assumers reuse.
  const options = () =>
    ({ region: "us-east-1", endpoint, parentClientConfig: { requestHandler: new NodeHttpHandler() } }) as Parameters<
      typeof getDefaultRoleAssumer
    >[0];
  const params = { RoleArn: "arn:aws:iam::123456789012:role/r", RoleSessionName: "s" };

  it.each([
    [
      "getDefaultRoleAssumer",
      () => getDefaultRoleAssumer(options())({ accessKeyId: "AKID", secretAccessKey: "SECRET" }, params),
    ],
    [
      "getDefaultRoleAssumerWithWebIdentity",
      () => getDefaultRoleAssumerWithWebIdentity(options())({ ...params, WebIdentityToken: "token" }),
    ],
  ])("%s fails a call the server never responds to after 60 seconds", async (_, assumeRole) => {
    // A 100 ms timeout stands in for the 60 seconds.
    const timeoutSpy = vi.spyOn(AbortSignal, "timeout").mockImplementation(() => timeout(100));

    await expect(assumeRole()).rejects.toMatchObject({ name: "AbortError" });
    expect(timeoutSpy).toHaveBeenCalledWith(60_000);
  });
});
