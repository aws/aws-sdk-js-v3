import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

import { NodeHttpHandler } from "@smithy/node-http-handler";
import { afterAll, beforeAll, describe, expect, test as it } from "vitest";

import { CognitoIdentityClient, GetIdCommand } from "./submodules/cognito-identity";
import { CreateOAuth2TokenCommand, SigninClient } from "./submodules/signin";
import { GetRoleCredentialsCommand, SSOClient } from "./submodules/sso";
import { CreateTokenCommand, SSOOIDCClient } from "./submodules/sso-oidc";
import { AssumeRoleCommand, STSClient } from "./submodules/sts";

const clients = [
  {
    name: "STS",
    Client: STSClient,
    command: () => new AssumeRoleCommand({ RoleArn: "arn:aws:iam::123456789012:role/r", RoleSessionName: "s" }),
  },
  {
    name: "SSO",
    Client: SSOClient,
    command: () => new GetRoleCredentialsCommand({ accessToken: "t", accountId: "123456789012", roleName: "r" }),
  },
  {
    name: "SSO-OIDC",
    Client: SSOOIDCClient,
    command: () => new CreateTokenCommand({ clientId: "c", clientSecret: "s", grantType: "refresh_token" }),
  },
  {
    name: "Sign-In",
    Client: SigninClient,
    command: () => new CreateOAuth2TokenCommand({ tokenInput: { clientId: "c", grantType: "refresh_token" } }),
  },
  {
    name: "Cognito Identity",
    Client: CognitoIdentityClient,
    command: () => new GetIdCommand({ IdentityPoolId: "us-east-1:00000000-0000-0000-0000-000000000000" }),
  },
] as const;

describe("default request handler of nested clients", () => {
  // Accepts connections and never responds.
  let server: Server;
  let endpoint: string;

  beforeAll(async () => {
    server = createServer(() => {});
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    endpoint = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  afterAll(async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  });

  // Typed loosely, because calling send() on a union of the client types doesn't type check.
  const createClient = (Client: (typeof clients)[number]["Client"], config = {}) =>
    new Client({
      region: "us-east-1",
      endpoint,
      maxAttempts: 1,
      credentials: { accessKeyId: "AKID", secretAccessKey: "SECRET" },
      ...config,
    }) as unknown as {
      send(command: unknown, options?: { requestTimeout?: number }): Promise<unknown>;
      destroy(): void;
      config: { requestHandler: unknown };
    };

  describe.each(clients)("$name", ({ Client, command }) => {
    it("fails a request the server never responds to, with a 60 second default request timeout", async () => {
      const client = createClient(Client);

      // A short per-request timeout stands in for the 60 seconds, which throws only with throwOnRequestTimeout.
      await expect(client.send(command(), { requestTimeout: 100 })).rejects.toMatchObject({
        name: "TimeoutError",
      });
      expect((client.config.requestHandler as NodeHttpHandler).httpHandlerConfigs()).toMatchObject({
        requestTimeout: 60_000,
        throwOnRequestTimeout: true,
      });
      client.destroy();
    });

    it("uses a request handler passed in the client config as is", () => {
      const requestHandler = new NodeHttpHandler();
      const client = createClient(Client, { requestHandler });

      expect(client.config.requestHandler).toBe(requestHandler);
      client.destroy();
    });
  });
});
