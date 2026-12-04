import { externalDataInterceptor } from "@smithy/core/config";
import type { HttpRequest } from "@smithy/core/protocols";
import { HttpResponse } from "@smithy/core/protocols";
import { NodeHttpHandler } from "@smithy/node-http-handler";
import type { NodeHttpHandlerOptions } from "@smithy/types";
import { createHash, generateKeyPairSync } from "node:crypto";
import { promises as fsPromises } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { PassThrough } from "node:stream";
import { vi } from "vitest";

export const START_MS = new Date("2024-01-01T00:00:00Z").getTime();

export type SourceName = "assumeRole" | "webIdentity" | "sso" | "signIn" | "container" | "imds";

/** A mocked credential source. Each successful call issues a new access key, e.g. `STS_AR_KEY_2`. */
export interface MockSource {
  readonly name: SourceName;
  mode: "up" | "down";
  /** Lifetime of the credentials the source issues. */
  lifetimeMs: number;
  /** HTTP requests the source has received, including failed ones. */
  requests: number;
  /** Credentials the source has issued. */
  issued: number;
  /** When false, the source returns the last access key again with a new expiration, as IMDS and containers do. */
  rotates: boolean;
}

export const KEY_PREFIX: Record<SourceName, string> = {
  assumeRole: "STS_AR_KEY",
  webIdentity: "STS_ARWI_KEY",
  sso: "SSO_KEY",
  signIn: "LOGIN_KEY",
  container: "CONTAINER_KEY",
  imds: "IMDS_KEY",
};

const createSource = (name: SourceName): MockSource => ({
  name,
  mode: "up",
  lifetimeMs: 3600_000,
  requests: 0,
  issued: 0,
  rotates: true,
});

export const sources: Record<SourceName, MockSource> = {
  assumeRole: createSource("assumeRole"),
  webIdentity: createSource("webIdentity"),
  sso: createSource("sso"),
  signIn: createSource("signIn"),
  container: createSource("container"),
  imds: createSource("imds"),
};

/** The access key and session token each operation on the target service was signed with, in order. */
export const signedWith: { accessKeyId: string; sessionToken?: string }[] = [];

/** How the target service treats the requests it receives. */
export const target = {
  /** Access keys the service rejects, as if they had been revoked or had expired early. */
  rejectedKeys: new Set<string>(),
  /** Error code of the rejection. STS models `ExpiredTokenException` but not `ExpiredToken`. */
  errorCode: "ExpiredToken",
};

/** Credentials the most recent operation was signed with. */
export const signingCredentials = () => signedWith[signedWith.length - 1];

const issue = (source: MockSource) => {
  const n = source.rotates || source.issued === 0 ? ++source.issued : source.issued;
  const accessKeyId = `${KEY_PREFIX[source.name]}_${n}`;
  return {
    accessKeyId,
    secretAccessKey: `${accessKeyId}_SECRET`,
    sessionToken: `${accessKeyId}_SESSION`,
    expiration: new Date(Date.now() + source.lifetimeMs),
  };
};

const respond = (statusCode: number, text: string, headers: Record<string, string> = {}) => {
  const body = new PassThrough({});
  body.end(text);
  return { response: new HttpResponse({ statusCode, body, headers }) };
};

const stsCredentials = (action: string, source: MockSource) => {
  const credentials = issue(source);
  return respond(
    200,
    `<${action}Response xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<${action}Result>
  <Credentials>
    <AccessKeyId>${credentials.accessKeyId}</AccessKeyId>
    <SecretAccessKey>${credentials.secretAccessKey}</SecretAccessKey>
    <SessionToken>${credentials.sessionToken}</SessionToken>
    <Expiration>${credentials.expiration.toISOString()}</Expiration>
  </Credentials>
</${action}Result>
</${action}Response>`
  );
};

const stsUnavailable = () =>
  respond(
    503,
    `<ErrorResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<Error><Type>Receiver</Type><Code>ServiceUnavailable</Code><Message>STS is unavailable</Message></Error>
<RequestId>01234567-89ab-cdef-0123-456789abcdef</RequestId>
</ErrorResponse>`,
    { "content-type": "text/xml" }
  );

/** Answers every request the SDK sends: credential sources and the target service. */
export class MockHttpHandler {
  public static create(instanceOrOptions?: any) {
    if (typeof instanceOrOptions?.handle === "function") {
      return instanceOrOptions;
    }
    return new MockHttpHandler();
  }

  public async handle(request: HttpRequest) {
    const body = typeof request.body === "string" ? request.body : "";
    const action = /Action=(\w+)/.exec(body)?.[1];

    if (action === "AssumeRole" || action === "AssumeRoleWithWebIdentity") {
      const source = action === "AssumeRole" ? sources.assumeRole : sources.webIdentity;
      source.requests++;
      return source.mode === "up" ? stsCredentials(action, source) : stsUnavailable();
    }

    if (action === "GetCallerIdentity") {
      const authorization = String(request.headers.authorization ?? request.headers.Authorization ?? "");
      const accessKeyId = /Credential=([^/]+)\//.exec(authorization)?.[1] ?? "UNSIGNED";
      signedWith.push({ accessKeyId, sessionToken: request.headers["x-amz-security-token"] });
      if (target.rejectedKeys.has(accessKeyId)) {
        return respond(
          400,
          `<ErrorResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<Error><Type>Sender</Type><Code>${target.errorCode}</Code><Message>The security token included in the request is expired</Message></Error>
<RequestId>01234567-89ab-cdef-0123-456789abcdef</RequestId>
</ErrorResponse>`,
          { "content-type": "text/xml" }
        );
      }
      return respond(
        200,
        `<GetCallerIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<GetCallerIdentityResult><Account>123456789012</Account></GetCallerIdentityResult>
</GetCallerIdentityResponse>`
      );
    }

    if (request.path?.includes("/federation/credentials")) {
      sources.sso.requests++;
      if (sources.sso.mode === "down") {
        return respond(503, JSON.stringify({ message: "SSO is unavailable" }));
      }
      const credentials = issue(sources.sso);
      return respond(
        200,
        JSON.stringify({ roleCredentials: { ...credentials, expiration: credentials.expiration.getTime() } })
      );
    }

    if (request.path?.includes("/v1/token") && request.headers.DPoP) {
      sources.signIn.requests++;
      if (sources.signIn.mode === "down") {
        return respond(503, "");
      }
      const credentials = issue(sources.signIn);
      return respond(
        200,
        JSON.stringify({
          accessToken: {
            accessKeyId: credentials.accessKeyId,
            secretAccessKey: credentials.secretAccessKey,
            sessionToken: credentials.sessionToken,
          },
          refreshToken: `REFRESH_TOKEN_${sources.signIn.issued}`,
          expiresIn: sources.signIn.lifetimeMs / 1000,
        })
      );
    }

    if (request.hostname === "169.254.170.23") {
      sources.container.requests++;
      if (sources.container.mode === "down") {
        return respond(503, "");
      }
      const credentials = issue(sources.container);
      return respond(
        200,
        JSON.stringify({
          AccessKeyId: credentials.accessKeyId,
          SecretAccessKey: credentials.secretAccessKey,
          Token: credentials.sessionToken,
          Expiration: credentials.expiration.toISOString(),
        })
      );
    }

    throw new Error(`MockHttpHandler: unexpected request to ${request.hostname}${request.path}`);
  }

  public updateHttpClientConfig(key: keyof NodeHttpHandlerOptions, value: NodeHttpHandlerOptions[typeof key]): void {}

  public httpHandlerConfigs(): NodeHttpHandlerOptions {
    return {};
  }
}

/** Every environment variable that affects credential resolution. */
const CREDENTIAL_ENV = [
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "AWS_SESSION_TOKEN",
  "AWS_CREDENTIAL_EXPIRATION",
  "AWS_PROFILE",
  "AWS_REGION",
  "AWS_DEFAULT_REGION",
  "AWS_CONFIG_FILE",
  "AWS_SHARED_CREDENTIALS_FILE",
  "AWS_WEB_IDENTITY_TOKEN_FILE",
  "AWS_ROLE_ARN",
  "AWS_ROLE_SESSION_NAME",
  "AWS_CONTAINER_CREDENTIALS_FULL_URI",
  "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
  "AWS_CONTAINER_AUTHORIZATION_TOKEN",
  "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
  "AWS_EC2_METADATA_DISABLED",
  "AWS_EC2_METADATA_SERVICE_ENDPOINT",
  "AWS_MAX_ATTEMPTS",
  "AWS_LOGIN_CACHE_DIRECTORY",
  "AWS_SDK_UA_APP_ID",
] as const;

let savedEnv: Partial<Record<(typeof CREDENTIAL_ENV)[number], string>> = {};
let originalCreate: typeof NodeHttpHandler.create;
let loginCacheDirectory: string | undefined;

export let now = START_MS;

/** Moves the clock forward. */
export const elapse = (ms: number) => {
  now += ms;
};

/** Lets a background refresh started by the last operation finish. */
export const settle = async () => {
  for (let i = 0; i < 20; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
};

/** Refresh warnings the SDK logged. */
export const refreshWarnings = () =>
  vi
    .mocked(console.warn)
    .mock.calls.map((args) => String(args[0]))
    .filter((message) => message.startsWith("Credential refresh failed"));

/**
 * Resets the environment, files, clock and sources to a known baseline. IMDS is disabled, and
 * clients don't retry, so each refresh attempt is one request to its source.
 */
export const resetBaseline = () => {
  savedEnv = {};
  for (const name of CREDENTIAL_ENV) {
    savedEnv[name] = process.env[name];
    delete process.env[name];
  }
  process.env.AWS_REGION = "us-west-2";
  process.env.AWS_EC2_METADATA_DISABLED = "true";
  process.env.AWS_MAX_ATTEMPTS = "1";

  originalCreate = NodeHttpHandler.create;
  NodeHttpHandler.create = MockHttpHandler.create as typeof NodeHttpHandler.create;

  mockConfigFile("");
  externalDataInterceptor.interceptFile(join(homedir(), ".aws", "credentials"), "");

  for (const source of Object.values(sources)) {
    Object.assign(source, createSource(source.name));
  }
  signedWith.length = 0;
  target.rejectedKeys.clear();
  target.errorCode = "ExpiredToken";

  now = START_MS;
  vi.spyOn(Date, "now").mockImplementation(() => now);
  vi.spyOn(Math, "random").mockReturnValue(0.4);
  vi.spyOn(console, "warn").mockImplementation(() => {});
};

export const restoreBaseline = async () => {
  for (const name of CREDENTIAL_ENV) {
    if (savedEnv[name] === undefined) {
      delete process.env[name];
    } else {
      process.env[name] = savedEnv[name];
    }
  }
  NodeHttpHandler.create = originalCreate;
  delete externalDataInterceptor.getTokenRecord().exec;
  if (loginCacheDirectory) {
    await fsPromises.rm(loginCacheDirectory, { recursive: true, force: true });
    loginCacheDirectory = undefined;
  }
  vi.restoreAllMocks();
};

/** Sets `~/.aws/config` to `text`, written as it would appear on disk. */
export const mockConfigFile = (text: string) => {
  externalDataInterceptor.interceptFile(join(homedir(), ".aws", "config"), text.replace(/^[ \t]+/gm, ""));
};

/** Writes the SSO token `aws sso login` would cache for `sessionName`. */
export const mockSsoLogin = (sessionName: string, expiresAt = new Date(Date.now() + 8 * 3600_000)) => {
  externalDataInterceptor.interceptToken(sessionName, {
    accessToken: "SSO_BEARER_TOKEN",
    expiresAt: expiresAt.toISOString(),
  });
};

/** Writes the token file `aws login` would cache for `loginSession`, holding credentials from Sign-In. */
export const mockAwsLogin = async (loginSession: string) => {
  loginCacheDirectory ??= await fsPromises.mkdtemp(join(tmpdir(), "aws-sdk-credential-refresh-"));
  process.env.AWS_LOGIN_CACHE_DIRECTORY = loginCacheDirectory;
  const credentials = issue(sources.signIn);
  const { privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  const token = {
    accessToken: {
      accessKeyId: credentials.accessKeyId,
      secretAccessKey: credentials.secretAccessKey,
      sessionToken: credentials.sessionToken,
      accountId: "123456789012",
      expiresAt: credentials.expiration.toISOString(),
    },
    clientId: "arn:aws:signin:::devtools/same-device",
    refreshToken: "REFRESH_TOKEN_0",
    dpopKey: privateKey.export({ type: "sec1", format: "pem" }),
  };
  const fileName = `${createHash("sha256").update(Buffer.from(loginSession, "utf8")).digest("hex")}.json`;
  await fsPromises.writeFile(join(loginCacheDirectory, fileName), JSON.stringify(token), "utf8");
};

/** Times the mocked `credential_process` command has run. */
export let processRuns = 0;

/**
 * Makes the `credential_process` command `command` print `output`, without starting a process.
 * The provider checks `Expiration` against the real clock, not the mocked one.
 */
export const mockCredentialProcess = (command: string, output: Record<string, unknown>) => {
  processRuns = 0;
  externalDataInterceptor.interceptToken("exec", (bin: string, ...args: any[]) => {
    const callback = args.find((arg) => typeof arg === "function");
    if (bin !== command) {
      return callback(new Error(`unexpected command ${bin}`));
    }
    processRuns++;
    return callback(null, { stdout: JSON.stringify(output) });
  });
};

let imdsServer: Server | undefined;

/**
 * Starts a local IMDS on 127.0.0.1. IMDS credentials are fetched with node:http, not the client's HTTP handler,
 * so they can't be answered by MockHttpHandler.
 */
export const startImds = async () => {
  imdsServer = createServer((request, response) => {
    if (request.method === "PUT" && request.url === "/latest/api/token") {
      response.end("IMDS_TOKEN");
    } else if (request.url === "/latest/meta-data/iam/security-credentials/") {
      response.end("InstanceRole");
    } else if (request.url === "/latest/meta-data/iam/security-credentials/InstanceRole") {
      sources.imds.requests++;
      if (sources.imds.mode === "down") {
        response.statusCode = 500;
        response.end();
        return;
      }
      const credentials = issue(sources.imds);
      response.end(
        JSON.stringify({
          Code: "Success",
          AccessKeyId: credentials.accessKeyId,
          SecretAccessKey: credentials.secretAccessKey,
          Token: credentials.sessionToken,
          Expiration: credentials.expiration.toISOString(),
        })
      );
    } else {
      response.statusCode = 404;
      response.end();
    }
  });
  await new Promise<void>((resolve) => imdsServer!.listen(0, "127.0.0.1", resolve));
};

export const stopImds = async () => {
  await new Promise((resolve) => imdsServer?.close(resolve));
  imdsServer = undefined;
};

/** Points the SDK at the local IMDS, as on an EC2 instance with an instance role. */
export const mockImdsEnvironment = () => {
  delete process.env.AWS_EC2_METADATA_DISABLED;
  process.env.AWS_EC2_METADATA_SERVICE_ENDPOINT = `http://127.0.0.1:${(imdsServer!.address() as AddressInfo).port}`;
};

/** Points the SDK at a container credentials endpoint, as ECS or EKS Pod Identity would. */
export const mockContainerEnvironment = () => {
  process.env.AWS_CONTAINER_CREDENTIALS_FULL_URI = "http://169.254.170.23/v1/credentials";
};

/** Sets the environment an EKS IRSA pod would have. */
export const mockWebIdentityEnvironment = () => {
  process.env.AWS_WEB_IDENTITY_TOKEN_FILE = "/var/run/secrets/eks.amazonaws.com/serviceaccount/token";
  process.env.AWS_ROLE_ARN = "arn:aws:iam::111122223333:role/PodRole";
  externalDataInterceptor.interceptToken(process.env.AWS_WEB_IDENTITY_TOKEN_FILE, "WEB_IDENTITY_TOKEN");
};
