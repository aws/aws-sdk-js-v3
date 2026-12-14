import { STS } from "@aws-sdk/client-sts";
import { externalDataInterceptor } from "@smithy/core/config";
import type { HttpRequest } from "@smithy/core/protocols";
import { HttpResponse } from "@smithy/core/protocols";
import type { NodeHttpHandlerOptions, ParsedIniData } from "@smithy/types";
import { createHash, generateKeyPairSync } from "node:crypto";
import { promises as fsPromises } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { PassThrough } from "node:stream";
import { afterEach, beforeEach, describe, expect, test as it, vi } from "vitest";

import { fromIni } from "./fromIni";

let iniProfileData: ParsedIniData = null as any;

function setIniProfileData(data: ParsedIniData) {
  iniProfileData = data;
  let buffer = "";
  for (const profile in data) {
    if (profile.startsWith("sso-session.")) {
      buffer += `[sso-session ${profile.split("sso-session.")[1]}]\n`;
    } else {
      buffer += `[profile ${profile}]\n`;
    }
    for (const [k, v] of Object.entries(data[profile])) {
      buffer += `${k} = ${v}\n`;
    }
    buffer += "\n";
  }
  const dir = join(homedir(), ".aws");
  externalDataInterceptor.interceptFile(join(dir, "config"), buffer);
}

/** Controls the mock Sign-In service: counts token refresh requests and sets the response. */
const signIn = {
  requests: 0,
  respondWith: "success" as "success" | "TOKEN_EXPIRED" | "unavailable",
};

class MockNodeHttpHandler {
  static create(instanceOrOptions?: any) {
    if (typeof instanceOrOptions?.handle === "function") {
      return instanceOrOptions;
    }
    return new MockNodeHttpHandler();
  }

  async handle(request: HttpRequest) {
    const body = new PassThrough({});

    const region = (request.hostname.match(/sts\.(.*?)\./) || [, "unknown"])[1];

    if (request.path?.includes("/v1/token") && request.headers["DPoP"]) {
      signIn.requests++;
      if (signIn.respondWith === "unavailable") {
        body.end("");
        return { response: new HttpResponse({ statusCode: 503, body, headers: {} }) };
      }
      if (signIn.respondWith === "TOKEN_EXPIRED") {
        body.end(JSON.stringify({ error: "TOKEN_EXPIRED", message: "The refresh token has expired." }));
        return {
          response: new HttpResponse({
            statusCode: 403,
            body,
            headers: { "x-amzn-errortype": "AccessDeniedException" },
          }),
        };
      }
      body.write(
        JSON.stringify({
          accessToken: {
            accessKeyId: "LOGIN_REFRESHED_ACCESS_KEY_ID",
            secretAccessKey: "LOGIN_REFRESHED_SECRET_ACCESS_KEY",
            sessionToken: "LOGIN_REFRESHED_SESSION_TOKEN",
          },
          refreshToken: "REFRESHED_TOKEN",
          expiresIn: 900,
        })
      );
    } else if (request.headers.Authorization === "container-authorization") {
      body.write(
        JSON.stringify({
          AccessKeyId: "CONTAINER_ACCESS_KEY",
          SecretAccessKey: "CONTAINER_SECRET_ACCESS_KEY",
          Token: "CONTAINER_TOKEN",
          Expiration: "3000-01-01T00:00:00.000Z",
        })
      );
    } else if (request.path?.includes("/federation/credentials")) {
      body.write(
        JSON.stringify({
          roleCredentials: {
            accessKeyId: "SSO_ACCESS_KEY_ID",
            secretAccessKey: "SSO_SECRET_ACCESS_KEY",
            sessionToken: "SSO_SESSION_TOKEN",
            expiration: "3000-01-01T00:00:00.000Z",
          },
        })
      );
    } else if (request.body?.includes("Action=AssumeRoleWithWebIdentity")) {
      body.write(`
<AssumeRoleWithWebIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<AssumeRoleWithWebIdentityResult>
<Credentials>
  <AccessKeyId>STS_ARWI_ACCESS_KEY_ID</AccessKeyId>
  <SecretAccessKey>STS_ARWI_SECRET_ACCESS_KEY</SecretAccessKey>
  <SessionToken>STS_ARWI_SESSION_TOKEN_${region}</SessionToken>
  <Expiration>3000-01-01T00:00:00.000Z</Expiration>
</Credentials>
</AssumeRoleWithWebIdentityResult>
<ResponseMetadata>
<RequestId>01234567-89ab-cdef-0123-456789abcdef</RequestId>
</ResponseMetadata>
</AssumeRoleWithWebIdentityResponse>`);
    } else if (request.body?.includes("Action=AssumeRole")) {
      body.write(`
<AssumeRoleResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<AssumeRoleResult>
<Credentials>
  <AccessKeyId>STS_AR_ACCESS_KEY_ID</AccessKeyId>
  <SecretAccessKey>STS_AR_SECRET_ACCESS_KEY</SecretAccessKey>
  <SessionToken>STS_AR_SESSION_TOKEN_${region}</SessionToken>
  <Expiration>3000-01-01T00:00:00.000Z</Expiration>
</Credentials>
</AssumeRoleResult>
<ResponseMetadata>
<RequestId>01234567-89ab-cdef-0123-456789abcdef</RequestId>
</ResponseMetadata>
</AssumeRoleResponse>`);
    } else if (request.body.includes("Action=GetCallerIdentity")) {
      body.write(`
<GetCallerIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<GetCallerIdentityResult>
<Arn>arn:aws:iam::123456789012:user/Alice</Arn>
<UserId>AIDACKCEVSQ6C2EXAMPLE</UserId>
<Account>123456789012</Account>
</GetCallerIdentityResult>
<ResponseMetadata>
<RequestId>01234567-89ab-cdef-0123-456789abcdef</RequestId>
</ResponseMetadata>
</GetCallerIdentityResponse>`);
    } else {
      throw new Error("request not supported.");
    }
    body.end();
    return {
      response: new HttpResponse({
        statusCode: 200,
        body,
        headers: {},
      }),
    };
  }

  updateHttpClientConfig(key: keyof NodeHttpHandlerOptions, value: NodeHttpHandlerOptions[typeof key]): void {}

  httpHandlerConfigs(): NodeHttpHandlerOptions {
    return null as any;
  }
}

describe("fromIni region search order", () => {
  beforeEach(() => {
    process.env.AWS_PROFILE = "default";
    iniProfileData = {
      default: {
        output: "json",
        region: "us-stsar-1",
        role_arn: "ROLE_ARN",
        role_session_name: "ROLE_SESSION_NAME",
        external_id: "EXTERNAL_ID",
        source_profile: "assume",
      },
      assume: {
        region: "us-stsar-1",
        aws_access_key_id: "ASSUME_STATIC_ACCESS_KEY",
        aws_secret_access_key: "ASSUME_STATIC_SECRET_KEY",
      },
    };
    setIniProfileData(iniProfileData);
  });

  afterEach(() => {
    delete process.env.AWS_PROFILE;
  });

  it("should use 1st priority for the clientConfig given to the provider factory", async () => {
    const sts = new STS({
      requestHandler: new MockNodeHttpHandler(),
      region: "ap-northeast-2",
      credentials: fromIni({
        clientConfig: {
          requestHandler: new MockNodeHttpHandler(),
          region: "ap-northeast-1",
        },
      }),
    });

    await sts.getCallerIdentity({});
    const credentials = await sts.config.credentials();
    expect(credentials).toMatchObject({
      accessKeyId: "STS_AR_ACCESS_KEY_ID",
      secretAccessKey: "STS_AR_SECRET_ACCESS_KEY",
      sessionToken: "STS_AR_SESSION_TOKEN_ap-northeast-1",
    });
  });

  it("should use 2nd priority for the profile region", async () => {
    const sts = new STS({
      requestHandler: new MockNodeHttpHandler(),
      region: "ap-northeast-2",
      credentials: fromIni({
        clientConfig: {
          requestHandler: new MockNodeHttpHandler(),
        },
      }),
    });

    await sts.getCallerIdentity({});
    const credentials = await sts.config.credentials();
    expect(credentials).toMatchObject({
      accessKeyId: "STS_AR_ACCESS_KEY_ID",
      secretAccessKey: "STS_AR_SECRET_ACCESS_KEY",
      sessionToken: "STS_AR_SESSION_TOKEN_us-stsar-1",
    });
  });

  it("should use 3rd priority for the caller client", async () => {
    delete iniProfileData.default.region;
    setIniProfileData(iniProfileData);

    const sts = new STS({
      requestHandler: new MockNodeHttpHandler(),
      region: "ap-northeast-2",
      credentials: fromIni({
        clientConfig: {
          requestHandler: new MockNodeHttpHandler(),
        },
      }),
    });

    await sts.getCallerIdentity({});
    const credentials = await sts.config.credentials();
    expect(credentials).toMatchObject({
      accessKeyId: "STS_AR_ACCESS_KEY_ID",
      secretAccessKey: "STS_AR_SECRET_ACCESS_KEY",
      sessionToken: "STS_AR_SESSION_TOKEN_ap-northeast-2",
    });
  });

  it("should use 4th priority for the config file region", async () => {
    const credentialsData = await fromIni({
      clientConfig: {
        requestHandler: new MockNodeHttpHandler(),
      },
    })();

    const sts = new STS({
      requestHandler: new MockNodeHttpHandler(),
      credentials: credentialsData,
    });

    await sts.getCallerIdentity({});
    const credentials = await sts.config.credentials();
    expect(credentials).toMatchObject({
      accessKeyId: "STS_AR_ACCESS_KEY_ID",
      secretAccessKey: "STS_AR_SECRET_ACCESS_KEY",
      sessionToken: "STS_AR_SESSION_TOKEN_us-stsar-1",
    });
  });

  it("should use 5th priority for the AWS_REGION value", async () => {
    process.env.AWS_REGION = "ap-northeast-1";
    iniProfileData = {
      default: {
        role_arn: "ROLE_ARN",
        role_session_name: "ROLE_SESSION_NAME",
        external_id: "EXTERNAL_ID",
        source_profile: "assume",
      },
      assume: {
        aws_access_key_id: "ASSUME_STATIC_ACCESS_KEY",
        aws_secret_access_key: "ASSUME_STATIC_SECRET_KEY",
      },
    };
    setIniProfileData(iniProfileData);

    const credentialsData = await fromIni({
      clientConfig: {
        requestHandler: new MockNodeHttpHandler(),
      },
    })();

    const sts = new STS({
      requestHandler: new MockNodeHttpHandler(),
      credentials: credentialsData,
    });

    await sts.getCallerIdentity({});
    const credentials = await sts.config.credentials();
    expect(credentials).toMatchObject({
      accessKeyId: "STS_AR_ACCESS_KEY_ID",
      secretAccessKey: "STS_AR_SECRET_ACCESS_KEY",
      sessionToken: "STS_AR_SESSION_TOKEN_ap-northeast-1",
    });
  });

  it("should use 6th priority for the default partition's default region", async () => {
    delete process.env.AWS_REGION;
    iniProfileData = {
      default: {
        role_arn: "ROLE_ARN",
        role_session_name: "ROLE_SESSION_NAME",
        external_id: "EXTERNAL_ID",
        source_profile: "assume",
      },
      assume: {
        aws_access_key_id: "ASSUME_STATIC_ACCESS_KEY",
        aws_secret_access_key: "ASSUME_STATIC_SECRET_KEY",
      },
    };
    setIniProfileData(iniProfileData);

    const credentialsData = await fromIni({
      clientConfig: {
        requestHandler: new MockNodeHttpHandler(),
      },
    })();

    const sts = new STS({
      requestHandler: new MockNodeHttpHandler(),
      region: "ap-northeast-2",
      credentials: credentialsData,
    });

    await sts.getCallerIdentity({});
    const credentials = await sts.config.credentials();
    expect(credentials).toMatchObject({
      accessKeyId: "STS_AR_ACCESS_KEY_ID",
      secretAccessKey: "STS_AR_SECRET_ACCESS_KEY",
      sessionToken: "STS_AR_SESSION_TOKEN_us-east-1",
    });
  });
});

describe("fromIni login profile after a service rejects its credentials", () => {
  const loginSession = "arn:aws:sts::123456789012:assumed-role/Admin/admin";
  // Environment variables that would make fromIni read real AWS files instead of the intercepted ones.
  const isolatedEnv = ["AWS_CONFIG_FILE", "AWS_SHARED_CREDENTIALS_FILE", "AWS_PROFILE"] as const;
  let savedEnv: Partial<Record<(typeof isolatedEnv)[number], string>>;
  let cacheDirectory: string;
  let writeToken: (expiresAt: string) => Promise<void>;

  beforeEach(async () => {
    savedEnv = {};
    for (const name of isolatedEnv) {
      savedEnv[name] = process.env[name];
      delete process.env[name];
    }
    externalDataInterceptor.interceptFile(join(homedir(), ".aws", "credentials"), "");
    signIn.requests = 0;
    signIn.respondWith = "success";
    cacheDirectory = await fsPromises.mkdtemp(join(tmpdir(), "aws-sdk-fromIni-login-"));
    process.env.AWS_LOGIN_CACHE_DIRECTORY = cacheDirectory;

    const { privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
    const tokenFile = `${createHash("sha256").update(Buffer.from(loginSession, "utf8")).digest("hex")}.json`;
    writeToken = async (expiresAt) => {
      const token = {
        accessToken: {
          accessKeyId: "LOGIN_REJECTED_ACCESS_KEY_ID",
          secretAccessKey: "LOGIN_REJECTED_SECRET_ACCESS_KEY",
          sessionToken: "LOGIN_REJECTED_SESSION_TOKEN",
          accountId: "123456789012",
          expiresAt,
        },
        clientId: "test-client-id",
        refreshToken: "test-refresh-token",
        dpopKey: privateKey.export({ type: "sec1", format: "pem" }),
      };
      await fsPromises.writeFile(join(cacheDirectory, tokenFile), JSON.stringify(token), "utf8");
    };
    // Far from its own refresh window, so only the invalidation can trigger a refresh.
    await writeToken("3000-01-01T00:00:00.000Z");

    setIniProfileData({ default: { region: "us-west-2", login_session: loginSession } });
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    for (const name of isolatedEnv) {
      if (savedEnv[name] === undefined) {
        delete process.env[name];
      } else {
        process.env[name] = savedEnv[name];
      }
    }
    delete process.env.AWS_LOGIN_CACHE_DIRECTORY;
    await fsPromises.rm(cacheDirectory, { recursive: true, force: true });
  });

  // fromIni's return type doesn't declare invalidate, but a Login profile's provider has it.
  const createProvider = () =>
    fromIni({ clientConfig: { requestHandler: new MockNodeHttpHandler() } }) as ReturnType<typeof fromIni> & {
      invalidate(identity: { accessKeyId: string }): void;
    };

  it("uses the cached token without calling Sign-In before any invalidation", async () => {
    const credentials = await createProvider()();

    expect(credentials.accessKeyId).toBe("LOGIN_REJECTED_ACCESS_KEY_ID");
    expect(signIn.requests).toBe(0);
  });

  it("gets new credentials from Sign-In instead of returning the rejected ones", async () => {
    const provider = createProvider();
    const rejected = await provider();

    provider.invalidate({ accessKeyId: rejected.accessKeyId });
    const refreshed = await provider();

    expect(signIn.requests).toBe(1);
    expect(refreshed.accessKeyId).toBe("LOGIN_REFRESHED_ACCESS_KEY_ID");
  });

  it("raises the Sign-In error instead of returning the rejected credentials", async () => {
    const provider = createProvider();
    const rejected = await provider();
    signIn.respondWith = "TOKEN_EXPIRED";

    provider.invalidate({ accessKeyId: rejected.accessKeyId });

    await expect(provider()).rejects.toThrow("Your session has expired. Please reauthenticate.");
    expect(signIn.requests).toBe(1);
  });

  it("keeps the token's credentials and backs off when Sign-In is down in the token's last minutes", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const start = Date.now();
    const now = vi.spyOn(Date, "now").mockReturnValue(start);
    await writeToken(new Date(start + 10 * 60_000).toISOString());
    const provider = fromIni({ clientConfig: { requestHandler: new MockNodeHttpHandler(), maxAttempts: 1 } });
    const first = await provider();
    expect(signIn.requests).toBe(0);

    // 30 seconds left: the token is due for refresh, and each call waits for the refresh to finish.
    now.mockReturnValue(start + 10 * 60_000 - 30_000);
    signIn.respondWith = "unavailable";
    for (let call = 0; call < 5; call++) {
      await expect(provider()).resolves.toMatchObject({ accessKeyId: first.accessKeyId });
    }

    // One refresh tried Sign-In. The rest waited for the backoff.
    expect(signIn.requests).toBe(1);

    // Sign-In is back. The backoff here is 60 to 90 seconds. Once it has passed, the next call gets new credentials.
    signIn.respondWith = "success";
    now.mockReturnValue(start + 10 * 60_000 - 30_000 + 59_000);
    await expect(provider()).resolves.toMatchObject({ accessKeyId: first.accessKeyId });
    expect(signIn.requests).toBe(1);

    now.mockReturnValue(start + 10 * 60_000 - 30_000 + 91_000);
    await expect(provider()).resolves.toMatchObject({ accessKeyId: "LOGIN_REFRESHED_ACCESS_KEY_ID" });
    expect(signIn.requests).toBe(2);
  });
});

describe("fromIni when STS rejects a credential refresh", () => {
  const tokenFile = "/mock/web-identity-token";

  /**
   * Stands in for STS. The first AssumeRole or AssumeRoleWithWebIdentity call returns credentials that expire in
   * 1 hour. Every later one returns `errorCode`.
   */
  class StsHandler extends MockNodeHttpHandler {
    roleRequests = 0;

    constructor(
      private readonly errorCode: string,
      private readonly statusCode: number
    ) {
      super();
    }

    async handle(request: HttpRequest) {
      const body = new PassThrough({});
      const action = /Action=(\w+)/.exec(String(request.body))?.[1];
      if (action === "GetCallerIdentity") {
        body.end(`
<GetCallerIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<GetCallerIdentityResult><Account>123456789012</Account></GetCallerIdentityResult>
</GetCallerIdentityResponse>`);
        return { response: new HttpResponse({ statusCode: 200, body, headers: {} }) };
      }
      if (++this.roleRequests === 1) {
        body.end(`
<${action}Response xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<${action}Result>
<Credentials>
  <AccessKeyId>STS_ACCESS_KEY_ID</AccessKeyId>
  <SecretAccessKey>STS_SECRET_ACCESS_KEY</SecretAccessKey>
  <SessionToken>STS_SESSION_TOKEN</SessionToken>
  <Expiration>${new Date(Date.now() + 3600_000).toISOString()}</Expiration>
</Credentials>
</${action}Result>
</${action}Response>`);
        return { response: new HttpResponse({ statusCode: 200, body, headers: {} }) };
      }
      body.end(`
<ErrorResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
<Error><Type>Sender</Type><Code>${this.errorCode}</Code><Message>rejected</Message></Error>
<RequestId>01234567-89ab-cdef-0123-456789abcdef</RequestId>
</ErrorResponse>`);
      return {
        response: new HttpResponse({ statusCode: this.statusCode, body, headers: { "content-type": "text/xml" } }),
      };
    }
  }

  const profiles = {
    assumeRole: {
      default: { region: "us-west-2", role_arn: "arn:aws:iam::123456789012:role/r", source_profile: "base" },
      base: { aws_access_key_id: "BASE_ACCESS_KEY", aws_secret_access_key: "BASE_SECRET_KEY" },
    },
    webIdentity: {
      default: {
        region: "us-west-2",
        role_arn: "arn:aws:iam::123456789012:role/r",
        web_identity_token_file: tokenFile,
      },
    },
  };

  /**
   * Sends two requests from an STS client that uses fromIni. The clock moves to 30 seconds before the credentials
   * expire in between, so the second request refreshes them first.
   */
  const callTwice = async (kind: keyof typeof profiles, errorCode: string, statusCode: number) => {
    setIniProfileData(profiles[kind]);
    const handler = new StsHandler(errorCode, statusCode);
    const sts = new STS({ region: "us-west-2", requestHandler: handler, credentials: fromIni() });
    await sts.getCallerIdentity({});
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 3600_000 - 30_000);
    const second = await sts.getCallerIdentity({}).then(
      () => undefined,
      (error) => error
    );
    return { second, roleRequests: handler.roleRequests };
  };

  beforeEach(() => {
    process.env.AWS_PROFILE = "default";
    externalDataInterceptor.interceptFile(join(homedir(), ".aws", "credentials"), "");
    externalDataInterceptor.interceptToken(tokenFile, "web-identity-token");
  });

  afterEach(() => {
    delete process.env.AWS_PROFILE;
    vi.restoreAllMocks();
  });

  // Errors AssumeRole can return that the spec lists as unrecoverable.
  it.each([
    ["AccessDenied", 403],
    ["MalformedPolicyDocument", 400],
    ["PackedPolicyTooLarge", 400],
    ["RegionDisabledException", 403],
  ])("assume-role profile: fails the request when the refresh gets %s", async (code, statusCode) => {
    const { second, roleRequests } = await callTwice("assumeRole", code, statusCode);

    expect(roleRequests).toBe(2);
    expect(second?.Code).toBe(code);
    expect(second?.[Symbol.for("unrecoverable")]).toBe(true);
  });

  // Errors only AssumeRoleWithWebIdentity can return, plus one it shares with AssumeRole.
  it.each([
    ["IDPRejectedClaim", 403],
    ["InvalidIdentityToken", 400],
    ["AccessDenied", 403],
  ])("web-identity profile: fails the request when the refresh gets %s", async (code, statusCode) => {
    const { second, roleRequests } = await callTwice("webIdentity", code, statusCode);

    expect(roleRequests).toBe(2);
    expect(second?.Code).toBe(code);
    expect(second?.[Symbol.for("unrecoverable")]).toBe(true);
  });

  it.each(["assumeRole", "webIdentity"] as const)(
    "%s profile: keeps signing with the cached credentials when the refresh is throttled",
    async (kind) => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      const { second, roleRequests } = await callTwice(kind, "Throttling", 400);

      // The STS client retries the throttled call before the refresh gives up.
      expect(roleRequests).toBeGreaterThan(1);
      expect(second).toBeUndefined();
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("Credential refresh failed"));
    }
  );
});
