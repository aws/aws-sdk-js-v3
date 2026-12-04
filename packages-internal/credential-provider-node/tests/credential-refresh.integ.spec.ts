import { GetCallerIdentityCommand, STSClient } from "@aws-sdk/client-sts";
import { fromHttp } from "@aws-sdk/credential-provider-http";
import { fromIni } from "@aws-sdk/credential-provider-ini";
import { fromSSO } from "@aws-sdk/credential-provider-sso";
import { fromTokenFile } from "@aws-sdk/credential-provider-web-identity";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test as it } from "vitest";

import { defaultProvider } from "../src/defaultProvider";
import {
  elapse,
  KEY_PREFIX,
  mockAwsLogin,
  mockConfigFile,
  mockContainerEnvironment,
  mockCredentialProcess,
  mockImdsEnvironment,
  mockSsoLogin,
  mockWebIdentityEnvironment,
  MockHttpHandler,
  processRuns,
  refreshWarnings,
  resetBaseline,
  restoreBaseline,
  settle,
  signedWith,
  signingCredentials,
  type MockSource,
  sources,
  startImds,
  stopImds,
  target,
} from "./credential-refresh-harness";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

/** An in-scope credential source the default chain can find, and how to set it up. */
interface Scenario {
  name: string;
  source: () => MockSource;
  setup: () => void | Promise<void>;
  /** Requests one failed refresh attempt sends to the source, including the provider's own retries. */
  requestsPerFailedAttempt: number;
}

const scenarios: Scenario[] = [
  {
    name: "assume-role profile",
    source: () => sources.assumeRole,
    setup: () =>
      mockConfigFile(`
        [default]
        role_arn = arn:aws:iam::111122223333:role/AppRole
        source_profile = base

        [profile base]
        aws_access_key_id = BASE_ACCESS_KEY
        aws_secret_access_key = BASE_SECRET_KEY
      `),
    requestsPerFailedAttempt: 1,
  },
  {
    name: "web identity environment",
    source: () => sources.webIdentity,
    setup: mockWebIdentityEnvironment,
    requestsPerFailedAttempt: 1,
  },
  {
    name: "SSO profile",
    source: () => sources.sso,
    setup: () => {
      mockConfigFile(`
        [default]
        sso_session = my-sso
        sso_account_id = 111122223333
        sso_role_name = AppRole

        [sso-session my-sso]
        sso_region = us-east-1
        sso_start_url = https://example.awsapps.com/start
      `);
      mockSsoLogin("my-sso");
    },
    requestsPerFailedAttempt: 1,
  },
  {
    name: "login profile",
    source: () => sources.signIn,
    setup: async () => {
      mockConfigFile(`
        [default]
        login_session = arn:aws:sts::111122223333:assumed-role/Admin/admin
      `);
      await mockAwsLogin("arn:aws:sts::111122223333:assumed-role/Admin/admin");
    },
    requestsPerFailedAttempt: 1,
  },
  {
    name: "container endpoint",
    source: () => sources.container,
    setup: mockContainerEnvironment,
    // fromHttp retries a failed request 3 times.
    requestsPerFailedAttempt: 4,
  },
  {
    name: "EC2 instance metadata",
    source: () => sources.imds,
    setup: mockImdsEnvironment,
    requestsPerFailedAttempt: 1,
  },
];

/** The access key of the latest credentials `source` issued. */
const latestKey = (source: MockSource) => `${KEY_PREFIX[source.name]}_${source.issued}`;

/** A client that resolves credentials the default way, through the default chain. */
const createClient = (credentials?: NonNullable<ConstructorParameters<typeof STSClient>[0]>["credentials"]) =>
  new STSClient({ requestHandler: new MockHttpHandler(), ...(credentials && { credentials }) });

/** A client that retries, so a request rejected for its credentials can be retried with new ones. */
const createRetryingClient = (credentials?: Parameters<typeof createClient>[0]) =>
  new STSClient({ requestHandler: new MockHttpHandler(), maxAttempts: 3, ...(credentials && { credentials }) });

const callService = (client: STSClient) => client.send(new GetCallerIdentityCommand({}));

describe("credential refresh through a client", () => {
  beforeAll(startImds);
  afterAll(stopImds);
  beforeEach(resetBaseline);
  afterEach(restoreBaseline);

  describe("caching", () => {
    // Login is not listed: its fetcher reads the token file on every call, so a missing cache would
    // not show up as extra Sign-In calls.
    it.each(scenarios.filter(({ name }) => name !== "login profile"))(
      "$name: ten operations contact the source once",
      async ({ source, setup }) => {
        await setup();
        const client = createClient();

        for (let call = 0; call < 10; call++) {
          await callService(client);
        }

        expect(source().requests).toBe(1);
        expect(new Set(signedWith.map(({ accessKeyId }) => accessKeyId))).toEqual(new Set([latestKey(source())]));
      }
    );

    it("clients given the same provider object share its cache", async () => {
      await scenarios[0].setup();
      const credentials = defaultProvider();
      const first = createClient(credentials);
      const second = createClient(credentials);

      await callService(first);
      await callService(second);
      await callService(first);

      expect(sources.assumeRole.requests).toBe(1);
    });

    it("forceRefresh on the default chain refreshes the cache the client signs with", async () => {
      await scenarios[0].setup();
      const credentials = defaultProvider();
      const client = createClient(credentials);
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_1");

      await expect(credentials({ forceRefresh: true })).resolves.toMatchObject({ accessKeyId: "STS_AR_KEY_2" });
      expect(sources.assumeRole.requests).toBe(2);

      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_2");
      expect(sources.assumeRole.requests).toBe(2);
    });

    it("clients that each use the default chain each have their own cache", async () => {
      await scenarios[0].setup();

      await callService(createClient());
      await callService(createClient());

      expect(sources.assumeRole.requests).toBe(2);
    });

    it("a customer's own credential function is still cached by the client", async () => {
      let calls = 0;
      const client = createClient(async () => ({
        accessKeyId: `CUSTOM_KEY_${++calls}`,
        secretAccessKey: "CUSTOM_SECRET",
        expiration: new Date(Date.now() + HOUR),
      }));

      for (let call = 0; call < 10; call++) {
        await callService(client);
      }

      expect(calls).toBe(1);
      expect(signingCredentials().accessKeyId).toBe("CUSTOM_KEY_1");
    });

    // A provider passed as `credentials` is wrapped in a second cache unless it's marked `memoized`. That cache
    // would keep serving the old credentials until its own 5 minute window.
    it("the client adds no cache of its own, so a refresh in the advisory window reaches the next operation", async () => {
      await scenarios[0].setup();
      const client = createClient(defaultProvider());
      await callService(client);

      // 10 minutes left: inside the 15 minute advisory window for 1 hour credentials, outside a 5 minute one.
      elapse(50 * MINUTE);
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_1");
      await settle();

      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_2");
      expect(sources.assumeRole.requests).toBe(2);
    });
  });

  describe("static stability", () => {
    describe.each(scenarios)("$name", ({ source, setup, requestsPerFailedAttempt }) => {
      it("keeps signing with the cached credentials when the source is down in the last minute", async () => {
        await setup();
        const client = createClient();
        await callService(client);
        const cachedKey = signingCredentials().accessKeyId;
        const requestsBefore = source().requests;

        elapse(HOUR - 30_000);
        source().mode = "down";
        await callService(client);

        expect(signingCredentials().accessKeyId).toBe(cachedKey);
        expect(source().requests - requestsBefore).toBe(requestsPerFailedAttempt);
        expect(refreshWarnings()).toHaveLength(1);
      });

      it("keeps signing with the cached credentials after they expire while the source is down", async () => {
        await setup();
        const client = createClient();
        await callService(client);
        const cachedKey = signingCredentials().accessKeyId;

        elapse(HOUR + 30_000);
        source().mode = "down";
        await callService(client);

        expect(signingCredentials().accessKeyId).toBe(cachedKey);
        expect(refreshWarnings()).toHaveLength(1);
      });

      it("waits out the 60 to 90 second backoff, then picks up new credentials once the source is back", async () => {
        await setup();
        const client = createClient();
        await callService(client);
        const cachedKey = signingCredentials().accessKeyId;
        elapse(HOUR - 30_000);
        source().mode = "down";
        await callService(client);
        const requestsAfterFailure = source().requests;

        source().mode = "up";
        elapse(59_000);
        await callService(client);
        expect(signingCredentials().accessKeyId).toBe(cachedKey);
        expect(source().requests).toBe(requestsAfterFailure);

        elapse(32_000);
        await callService(client);
        expect(signingCredentials().accessKeyId).toBe(latestKey(source()));
        expect(signingCredentials().accessKeyId).not.toBe(cachedKey);
        expect(source().requests).toBe(requestsAfterFailure + 1);
      });
    });

    it("scales the backoff with the remaining lifetime when an early refresh fails", async () => {
      await scenarios[0].setup();
      sources.assumeRole.lifetimeMs = 6 * HOUR;
      const client = createClient();
      await callService(client);

      // 59 minutes left: inside the 60 minute advisory window, so the refresh runs in the background.
      elapse(6 * HOUR - 59 * MINUTE);
      sources.assumeRole.mode = "down";
      await callService(client);
      await settle();
      expect(sources.assumeRole.requests).toBe(2);
      expect(refreshWarnings()).toHaveLength(1);

      // The backoff is 60 seconds to 10 minutes here. With the random value pinned at 0.4 it is 276 seconds.
      sources.assumeRole.mode = "up";
      elapse(275_000);
      await callService(client);
      await settle();
      expect(sources.assumeRole.requests).toBe(2);

      elapse(2_000);
      await callService(client);
      await settle();
      expect(sources.assumeRole.requests).toBe(3);
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_2");
    });

    it("fails the operation when the first fetch fails, and tries again on the next one", async () => {
      await scenarios[0].setup();
      const client = createClient();
      sources.assumeRole.mode = "down";

      await expect(callService(client)).rejects.toThrow("STS is unavailable");

      sources.assumeRole.mode = "up";
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_1");
      expect(sources.assumeRole.requests).toBe(2);
    });
  });

  describe("invalidation when the service rejects the credentials", () => {
    describe.each(scenarios)("$name", ({ source, setup }) => {
      it("refreshes on an ExpiredToken reply and retries the request with the new credentials", async () => {
        await setup();
        const client = createRetryingClient();
        await callService(client);
        const rejectedKey = signingCredentials().accessKeyId;
        const requestsBefore = source().requests;
        target.rejectedKeys.add(rejectedKey);

        await callService(client);

        expect(signedWith.slice(-2).map(({ accessKeyId }) => accessKeyId)).toEqual([rejectedKey, latestKey(source())]);
        expect(latestKey(source())).not.toBe(rejectedKey);
        expect(source().requests).toBe(requestsBefore + 1);

        await callService(client);
        expect(signingCredentials().accessKeyId).toBe(latestKey(source()));
        expect(source().requests).toBe(requestsBefore + 1);
      });
    });

    it("backs off when the source returns the rejected credentials again", async () => {
      mockContainerEnvironment();
      sources.container.rotates = false;
      const client = createRetryingClient();
      await callService(client);
      target.rejectedKeys.add("CONTAINER_KEY_1");

      await expect(callService(client)).rejects.toMatchObject({ name: "ExpiredToken" });
      expect(sources.container.requests).toBe(2);
      expect(refreshWarnings()).toEqual([expect.stringContaining("returned the credentials the service rejected")]);

      // The credentials rotate, but the 60 to 90 second backoff hasn't elapsed.
      sources.container.rotates = true;
      elapse(59_000);
      await expect(callService(client)).rejects.toMatchObject({ name: "ExpiredToken" });
      expect(sources.container.requests).toBe(2);

      elapse(32_000);
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("CONTAINER_KEY_2");
    });

    it("keeps the rejected credentials and backs off when the source is down", async () => {
      await scenarios[0].setup();
      const client = createRetryingClient();
      await callService(client);
      target.rejectedKeys.add("STS_AR_KEY_1");
      sources.assumeRole.mode = "down";

      await expect(callService(client)).rejects.toMatchObject({ name: "ExpiredToken" });
      expect(sources.assumeRole.requests).toBe(2);
      expect(refreshWarnings()).toHaveLength(1);

      sources.assumeRole.mode = "up";
      elapse(91_000);
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_2");
    });

    it("an invalidation late in a long lifetime shortens the backoff to 60 to 90 seconds", async () => {
      await scenarios[0].setup();
      sources.assumeRole.lifetimeMs = 6 * HOUR;
      const client = createRetryingClient();
      await callService(client);

      // An advisory refresh fails and starts a backoff of several minutes.
      elapse(6 * HOUR - 59 * MINUTE);
      sources.assumeRole.mode = "down";
      await callService(client);
      await settle();
      expect(sources.assumeRole.requests).toBe(2);

      target.rejectedKeys.add("STS_AR_KEY_1");
      await expect(callService(client)).rejects.toMatchObject({ name: "ExpiredToken" });

      sources.assumeRole.mode = "up";
      elapse(91_000);
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_2");
    });

    it("does not invalidate on a modeled ExpiredTokenException", async () => {
      await scenarios[0].setup();
      const client = createRetryingClient();
      await callService(client);
      target.rejectedKeys.add("STS_AR_KEY_1");
      target.errorCode = "ExpiredTokenException";

      await expect(callService(client)).rejects.toMatchObject({ name: "ExpiredTokenException" });
      expect(signedWith).toHaveLength(2);
      expect(sources.assumeRole.requests).toBe(1);
    });

    it("does not invalidate or retry for a customer's own credential function", async () => {
      const client = createRetryingClient(async () => ({
        accessKeyId: "CUSTOM_KEY",
        secretAccessKey: "CUSTOM_SECRET",
        expiration: new Date(Date.now() + HOUR),
      }));
      await callService(client);
      target.rejectedKeys.add("CUSTOM_KEY");

      await expect(callService(client)).rejects.toMatchObject({ name: "ExpiredToken" });
      expect(signedWith).toHaveLength(2);
    });

    it("does not invalidate or retry for a credential process profile", async () => {
      mockConfigFile(`
        [default]
        credential_process = get-credentials
      `);
      mockCredentialProcess("get-credentials", {
        Version: 1,
        AccessKeyId: "PROCESS_KEY",
        SecretAccessKey: "PROCESS_SECRET",
        SessionToken: "PROCESS_SESSION",
        Expiration: "2099-01-01T00:00:00Z",
      });
      const client = createRetryingClient();
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("PROCESS_KEY");
      target.rejectedKeys.add("PROCESS_KEY");

      await expect(callService(client)).rejects.toMatchObject({ name: "ExpiredToken" });
      expect(signedWith).toHaveLength(2);
      expect(processRuns).toBe(1);
    });
  });

  describe("a provider passed directly as credentials", () => {
    const directProviders = [
      { name: "fromIni", scenario: "assume-role profile", create: () => fromIni() },
      { name: "fromTokenFile", scenario: "web identity environment", create: () => fromTokenFile() },
      { name: "fromSSO", scenario: "SSO profile", create: () => fromSSO() },
      { name: "fromHttp", scenario: "container endpoint", create: () => fromHttp() },
    ];

    describe.each(directProviders)("$name", ({ scenario, create }) => {
      const { source, setup } = scenarios.find(({ name }) => name === scenario)!;

      it("gets no second cache from the client, so an advisory refresh reaches the next operation", async () => {
        await setup();
        const client = createClient(create());
        await callService(client);
        const firstKey = signingCredentials().accessKeyId;

        // 10 minutes left: inside the 15 minute advisory window, outside the client's 5 minute one.
        elapse(50 * MINUTE);
        await callService(client);
        expect(signingCredentials().accessKeyId).toBe(firstKey);
        await settle();

        await callService(client);
        expect(signingCredentials().accessKeyId).toBe(latestKey(source()));
        expect(signingCredentials().accessKeyId).not.toBe(firstKey);
      });

      it("refreshes on an ExpiredToken reply and retries the request with the new credentials", async () => {
        await setup();
        const client = createRetryingClient(create());
        await callService(client);
        const rejectedKey = signingCredentials().accessKeyId;
        target.rejectedKeys.add(rejectedKey);

        await callService(client);

        expect(signedWith.slice(-2).map(({ accessKeyId }) => accessKeyId)).toEqual([rejectedKey, latestKey(source())]);
        expect(latestKey(source())).not.toBe(rejectedKey);
      });
    });

    it("fromIni shared by clients on two login profiles keeps each profile's credentials apart", async () => {
      const sessionA = "arn:aws:sts::111122223333:assumed-role/Admin/a";
      const sessionB = "arn:aws:sts::111122223333:assumed-role/Admin/b";
      mockConfigFile(`
        [profile a]
        login_session = ${sessionA}

        [profile b]
        login_session = ${sessionB}
      `);
      await mockAwsLogin(sessionA);
      await mockAwsLogin(sessionB);
      const credentials = fromIni();
      const clientFor = (profile: string) =>
        new STSClient({ requestHandler: new MockHttpHandler(), maxAttempts: 3, profile, credentials });
      const clientA = clientFor("a");
      const clientB = clientFor("b");

      await callService(clientA);
      expect(signingCredentials().accessKeyId).toBe("LOGIN_KEY_1");
      await callService(clientB);
      expect(signingCredentials().accessKeyId).toBe("LOGIN_KEY_2");

      // Only profile a's credentials are rejected, so only profile a calls Sign-In.
      target.rejectedKeys.add("LOGIN_KEY_1");
      await callService(clientA);
      expect(signingCredentials().accessKeyId).toBe("LOGIN_KEY_3");
      await callService(clientB);
      expect(signingCredentials().accessKeyId).toBe("LOGIN_KEY_2");
      expect(sources.signIn.requests).toBe(1);
    });
  });

  describe("a client on a named profile, with other profiles in the config", () => {
    const setupProfiles = () =>
      mockConfigFile(`
        [default]
        aws_access_key_id = DEFAULT_KEY
        aws_secret_access_key = DEFAULT_SECRET

        [profile app]
        role_arn = arn:aws:iam::111122223333:role/AppRole
        source_profile = base

        [profile base]
        aws_access_key_id = BASE_KEY
        aws_secret_access_key = BASE_SECRET
      `);
    const createAppClient = () =>
      new STSClient({ requestHandler: new MockHttpHandler(), maxAttempts: 3, profile: "app" });
    const signedKeys = () => signedWith.map(({ accessKeyId }) => accessKeyId);

    it("fails the operation when the profile's first fetch fails, without using another profile", async () => {
      setupProfiles();
      sources.assumeRole.mode = "down";

      await expect(callService(createAppClient())).rejects.toThrow("STS is unavailable");

      expect(signedKeys()).toEqual([]);
    });

    it("keeps the profile's cached credentials when its refresh fails, without using another profile", async () => {
      setupProfiles();
      const client = createAppClient();
      await callService(client);

      elapse(HOUR - 30_000);
      sources.assumeRole.mode = "down";
      await callService(client);
      elapse(HOUR);
      await callService(client);
      expect(signingCredentials().accessKeyId).toBe("STS_AR_KEY_1");

      sources.assumeRole.mode = "up";
      elapse(91_000);
      await callService(client);
      expect(signedKeys()).toEqual(["STS_AR_KEY_1", "STS_AR_KEY_1", "STS_AR_KEY_1", "STS_AR_KEY_2"]);
    });

    it("refreshes only through the profile's role after an ExpiredToken reply", async () => {
      setupProfiles();
      const client = createAppClient();
      await callService(client);
      target.rejectedKeys.add("STS_AR_KEY_1");

      await callService(client);

      expect(signedKeys()).toEqual(["STS_AR_KEY_1", "STS_AR_KEY_1", "STS_AR_KEY_2"]);
      expect(sources.assumeRole.requests).toBe(2);
    });
  });
});
