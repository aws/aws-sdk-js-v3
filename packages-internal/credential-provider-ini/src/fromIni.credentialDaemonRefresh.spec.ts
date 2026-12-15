import type { AwsCredentialIdentity } from "@smithy/types";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import type { Server, Socket } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Mock } from "vitest";
import { afterEach, beforeEach, describe, expect, test as it, vi } from "vitest";

import { fromIni } from "./fromIni";

/**
 * The shared credential refresh test cases, run with the credential daemon as the credential source,
 * through fromIni and a fake daemon on a Unix socket:
 * - `error` is NOT_RUNNING (nothing listening on the socket path),
 * - `nonRecoverableError` is each of REAUTH_REQUIRED, CREDENTIAL_NOT_FOUND and UNSUPPORTED_MATERIAL,
 * - `staleCredentials` is a reply whose expires_at is in the past,
 * - `sameCredentials` is a reply with the cached access key ID.
 *
 * In the advisory window the refresh runs in the background, so, as in the refresh lifecycle's own tests,
 * the refreshed credentials or the non-recoverable error reach the next call.
 * `rateLimited` has no hook here; a rate-limited call is checked as a call that doesn't contact the daemon.
 */

type CacheState = "none" | "valid" | "advisory" | "mandatory" | "expired";
type Response = "freshCredentials" | "staleCredentials" | "sameCredentials" | "error" | "nonRecoverableError";
type Expected = {
  result: "newCredentials" | "cachedCredentials" | "noCredentialsError" | "nonRecoverableError";
  sourceContacted: boolean;
  rateLimited: boolean;
  advisoryWindowSeconds?: number;
};
type Step =
  | { type: "getCredentials"; response?: Response; lifetimeSeconds?: number; expected: Expected }
  | { type: "invalidate"; rejectedAccessKeyId: string }
  | { type: "advanceTime"; seconds: number };
type RefreshCase = {
  id: string;
  given: { cachedCredentials: CacheState; accessKeyId?: string; refreshBackoffSeconds?: number };
  steps: Step[];
  skip?: string;
};

const get = (expected: Expected, response?: Response, lifetimeSeconds?: number): Step => ({
  type: "getCredentials",
  response,
  lifetimeSeconds,
  expected,
});
const advance = (seconds: number): Step => ({ type: "advanceTime", seconds });
const invalidate = (rejectedAccessKeyId: string): Step => ({ type: "invalidate", rejectedAccessKeyId });
const fresh = { result: "newCredentials", sourceContacted: true, rateLimited: false } as const;
const cached = { result: "cachedCredentials", sourceContacted: true, rateLimited: false } as const;
const cachedNoContact = { result: "cachedCredentials", sourceContacted: false, rateLimited: false } as const;
const rateLimited = { result: "cachedCredentials", sourceContacted: false, rateLimited: true } as const;
const nonRecoverable = { result: "nonRecoverableError", sourceContacted: true, rateLimited: false } as const;

const cases: RefreshCase[] = [
  { id: "valid-no-refresh-use-cached", given: { cachedCredentials: "valid" }, steps: [get(cachedNoContact)] },
  {
    id: "advisory-refresh-succeeds",
    given: { cachedCredentials: "advisory" },
    steps: [get(fresh, "freshCredentials")],
  },
  { id: "advisory-refresh-fails-uses-cached", given: { cachedCredentials: "advisory" }, steps: [get(cached, "error")] },
  {
    id: "mandatory-refresh-succeeds",
    given: { cachedCredentials: "mandatory" },
    steps: [get(fresh, "freshCredentials")],
  },
  {
    id: "mandatory-refresh-fails-uses-cached",
    given: { cachedCredentials: "mandatory" },
    steps: [get(cached, "error")],
  },
  { id: "expired-refresh-succeeds", given: { cachedCredentials: "expired" }, steps: [get(fresh, "freshCredentials")] },
  { id: "expired-refresh-fails-uses-expired", given: { cachedCredentials: "expired" }, steps: [get(cached, "error")] },
  {
    id: "no-cache-initial-fetch-fails-then-succeeds",
    given: { cachedCredentials: "none" },
    steps: [
      get({ result: "noCredentialsError", sourceContacted: true, rateLimited: false }, "error"),
      get(fresh, "freshCredentials"),
    ],
  },
  {
    id: "no-cache-initial-fetch-stale-response-cached",
    given: { cachedCredentials: "none" },
    steps: [get(fresh, "staleCredentials"), get(fresh, "freshCredentials")],
  },
  {
    id: "advisory-stale-response-uses-cached",
    given: { cachedCredentials: "advisory" },
    steps: [get(cached, "staleCredentials")],
  },
  {
    id: "mandatory-stale-response-uses-cached",
    given: { cachedCredentials: "mandatory" },
    steps: [get(cached, "staleCredentials")],
  },
  {
    id: "advisory-window-tier-5m",
    given: { cachedCredentials: "none" },
    steps: [get({ ...fresh, advisoryWindowSeconds: 300 }, "freshCredentials", 600)],
  },
  {
    id: "advisory-window-tier-15m",
    given: { cachedCredentials: "none" },
    steps: [get({ ...fresh, advisoryWindowSeconds: 900 }, "freshCredentials", 1230)],
  },
  {
    id: "advisory-window-tier-60m",
    given: { cachedCredentials: "none" },
    steps: [get({ ...fresh, advisoryWindowSeconds: 3600 }, "freshCredentials", 21600)],
  },
  {
    id: "advisory-window-recomputed-after-refresh",
    given: { cachedCredentials: "none" },
    steps: [
      get({ ...fresh, advisoryWindowSeconds: 3600 }, "freshCredentials", 21600),
      advance(18060),
      get({ ...fresh, advisoryWindowSeconds: 300 }, "freshCredentials", 600),
    ],
  },
  {
    id: "configured-advisory-window-overrides-tier",
    given: { cachedCredentials: "none" },
    steps: [],
    skip: "this SDK has no setting for the advisory window, for any credential source",
  },
  {
    id: "advisory-non-recoverable-raises-then-recovers",
    given: { cachedCredentials: "advisory" },
    steps: [get(nonRecoverable, "nonRecoverableError"), advance(6), get(fresh, "freshCredentials")],
  },
  {
    id: "mandatory-non-recoverable-raises-then-recovers",
    given: { cachedCredentials: "mandatory" },
    steps: [get(nonRecoverable, "nonRecoverableError"), advance(6), get(fresh, "freshCredentials")],
  },
  {
    id: "non-recoverable-error-cached-on-retry",
    given: { cachedCredentials: "advisory" },
    steps: [
      get(nonRecoverable, "nonRecoverableError"),
      get({ result: "nonRecoverableError", sourceContacted: false, rateLimited: false }),
    ],
  },
  {
    id: "invalidate-matching-akid-refresh-succeeds",
    given: { cachedCredentials: "valid", accessKeyId: "AKID-1" },
    steps: [invalidate("AKID-1"), get(fresh, "freshCredentials")],
  },
  {
    id: "invalidate-matching-akid-refresh-fails",
    given: { cachedCredentials: "valid", accessKeyId: "AKID-1" },
    steps: [invalidate("AKID-1"), get(cached, "error")],
  },
  {
    id: "invalidate-during-backoff-waits-for-expiry",
    given: { cachedCredentials: "expired", accessKeyId: "AKID-1", refreshBackoffSeconds: 75 },
    steps: [
      get(cached, "error"),
      advance(60),
      invalidate("AKID-1"),
      get(rateLimited),
      advance(20),
      get(fresh, "freshCredentials"),
    ],
  },
  {
    id: "invalidate-stale-akid-is-ignored",
    given: { cachedCredentials: "valid", accessKeyId: "AKID-2" },
    steps: [invalidate("AKID-1"), get(cachedNoContact)],
  },
  {
    id: "invalidate-refresh-returns-rejected-akid-fails",
    given: { cachedCredentials: "valid", accessKeyId: "AKID-1", refreshBackoffSeconds: 75 },
    steps: [
      invalidate("AKID-1"),
      get(cached, "sameCredentials"),
      get(rateLimited),
      advance(80),
      get(fresh, "freshCredentials"),
    ],
  },
  {
    id: "failed-refresh-backoff-blocks-until-elapsed",
    given: { cachedCredentials: "expired", refreshBackoffSeconds: 75 },
    steps: [get(cached, "error"), advance(60), get(rateLimited), advance(20), get(fresh, "freshCredentials")],
  },
  {
    id: "no-cache-non-recoverable-raises-then-recovers",
    given: { cachedCredentials: "none" },
    steps: [get(nonRecoverable, "nonRecoverableError"), advance(6), get(fresh, "freshCredentials")],
  },
];

// The daemon replies that are non-recoverable errors.
const NON_RECOVERABLE_CODES = ["REAUTH_REQUIRED", "CREDENTIAL_NOT_FOUND", "UNSUPPORTED_MATERIAL"] as const;
type NonRecoverableCode = (typeof NON_RECOVERABLE_CODES)[number];

const START_MS = new Date("2030-01-01T00:00:00Z").getTime();
const SIX_HOURS_S = 6 * 3600;
const MANDATORY_WINDOW_S = 60;
// Remaining lifetime of each seeded state, with a 6-hour lifetime and so a 60-minute advisory window.
const SEED_REMAINING_S: Record<Exclude<CacheState, "none">, number> = {
  valid: 2 * 3600,
  advisory: 30 * 60,
  mandatory: 30,
  expired: -30,
};
const FETCH_LOG = "@aws-sdk/credential-provider-daemon - fromCredentialDaemon";

const advisoryWindowFor = (lifetimeS: number) => (lifetimeS <= 20 * 60 ? 300 : lifetimeS < 90 * 60 ? 900 : 3600);

describe("fromIni with the credential daemon as the source: credential refresh cases", () => {
  let dir: string;
  let server: Server;
  let socketPath: string;
  let now: number;
  let replies: string[];
  let unexpectedRequests: string[];
  let open: Set<Socket>;
  let logger: Record<"debug" | "info" | "warn" | "error" | "trace", Mock<(...args: any[]) => void>>;
  let akidCounter: number;

  const fetches = () => logger.debug.mock.calls.filter(([message]) => message === FETCH_LOG).length;

  const sessionReply = (accessKeyId: string, expiresAtMs: number) =>
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      result: {
        credential: "dev",
        material: {
          type: "session_credentials",
          access_key_id: accessKeyId,
          secret_access_key: "s3cr3t",
          session_token: "token",
        },
        expires_at: new Date(expiresAtMs).toISOString(),
      },
    });

  const nonRecoverableReply = (code: NonRecoverableCode) =>
    JSON.stringify(
      code === "UNSUPPORTED_MATERIAL"
        ? { jsonrpc: "2.0", id: 1, result: { credential: "dev", material: { type: "bearer" }, expires_at: "x" } }
        : { jsonrpc: "2.0", id: 1, error: { code: -32000, message: "sign in again", data: { code } } }
    );

  // Waits for the daemon connections to close and the provider to handle the reply, including a refresh
  // that runs in the background.
  const settle = async () => {
    await vi.waitFor(() => expect(open.size).toBe(0));
    for (let i = 0; i < 3; i++) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  };

  beforeEach(async () => {
    dir = mkdtempSync(join(tmpdir(), "ini-daemon-refresh-"));
    socketPath = join(dir, "d.sock");
    replies = [];
    unexpectedRequests = [];
    open = new Set();
    akidCounter = 0;
    logger = { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn(), trace: vi.fn() };
    server = createServer((socket) => {
      open.add(socket);
      socket.on("close", () => open.delete(socket));
      let buffer = "";
      socket.on("data", (chunk) => {
        buffer += chunk.toString("utf8");
        if (!buffer.includes("\n")) {
          return;
        }
        const reply = replies.shift();
        if (reply === undefined) {
          unexpectedRequests.push(buffer);
          socket.end(nonRecoverableReply("CREDENTIAL_NOT_FOUND") + "\n");
          return;
        }
        socket.end(reply + "\n");
      });
      socket.on("error", () => {});
    });
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(socketPath, resolve);
    });
    process.env.AWS_CREDENTIAL_DAEMON_SOCKET = socketPath;

    now = START_MS;
    vi.spyOn(Date, "now").mockImplementation(() => now);
    // 0.5 pins the backoff after a failure near or past expiry at 75 seconds (60 to 90), and the
    // non-recoverable error cache at 3 seconds (1 to 5).
    vi.spyOn(Math, "random").mockReturnValue(0.5);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    delete process.env.AWS_CREDENTIAL_DAEMON_SOCKET;
    await new Promise((resolve) => server.close(resolve));
    rmSync(dir, { recursive: true, force: true });
  });

  type Run = { testCase: RefreshCase; code: NonRecoverableCode | undefined; name: string };
  const runs: Run[] = cases.flatMap((testCase): Run[] =>
    JSON.stringify(testCase.steps).includes("nonRecoverableError")
      ? NON_RECOVERABLE_CODES.map((code) => ({ testCase, code, name: `${testCase.id} (${code})` }))
      : [{ testCase, code: undefined, name: testCase.id }]
  );

  for (const { testCase } of runs.filter(({ testCase }) => testCase.skip)) {
    it.skip(`${testCase.id}: ${testCase.skip}`, () => {});
  }

  it.each(runs.filter(({ testCase }) => !testCase.skip))("$name", async ({ testCase, code }: Run) => {
    const configFilepath = join(dir, "config");
    const filepath = join(dir, "credentials");
    writeFileSync(configFilepath, "[profile dev]\ncredential_daemon = dev\n");
    writeFileSync(filepath, "");
    const provider = fromIni({ profile: "dev", configFilepath, filepath, logger }) as ReturnType<typeof fromIni> & {
      invalidate?: (identity: { accessKeyId: string }) => void;
    };

    // What the test expects the provider to hold.
    let cachedCreds: { accessKeyId: string; expiresAtMs: number; advisoryWindowS: number } | undefined;
    let cachedError: string | undefined;

    const { cachedCredentials: state, accessKeyId } = testCase.given;
    if (state !== "none") {
      const seedAkid = accessKeyId ?? `ASIASEED${++akidCounter}`;
      replies.push(sessionReply(seedAkid, now + SIX_HOURS_S * 1000));
      expect((await provider()).accessKeyId).toBe(seedAkid);
      await settle();
      cachedCreds = { accessKeyId: seedAkid, expiresAtMs: now + SIX_HOURS_S * 1000, advisoryWindowS: 3600 };
      now += (SIX_HOURS_S - SEED_REMAINING_S[state]) * 1000;
    }

    const call = () =>
      provider().then(
        (credentials: AwsCredentialIdentity) => ({ credentials, error: undefined as any }),
        (error) => ({ credentials: undefined as AwsCredentialIdentity | undefined, error })
      );

    for (const [index, step] of testCase.steps.entries()) {
      const where = `step ${index + 1}`;
      if (step.type === "advanceTime") {
        now += step.seconds * 1000;
        continue;
      }
      if (step.type === "invalidate") {
        provider.invalidate?.({ accessKeyId: step.rejectedAccessKeyId });
        if (cachedCreds !== undefined && cachedCreds.accessKeyId === step.rejectedAccessKeyId) {
          cachedCreds = { ...cachedCreds, expiresAtMs: Math.min(cachedCreds.expiresAtMs, now) };
        }
        continue;
      }

      const lifetimeS = step.lifetimeSeconds ?? SIX_HOURS_S;
      let replyAkid: string | undefined;
      let replyExpiresAtMs: number | undefined;
      switch (step.response) {
        case "freshCredentials":
          replyAkid = `ASIAFRESH${++akidCounter}`;
          replyExpiresAtMs = now + lifetimeS * 1000;
          replies.push(sessionReply(replyAkid, replyExpiresAtMs));
          break;
        case "staleCredentials":
          replyAkid = `ASIASTALE${++akidCounter}`;
          replyExpiresAtMs = now - 60_000;
          replies.push(sessionReply(replyAkid, replyExpiresAtMs));
          break;
        case "sameCredentials":
          replyAkid = cachedCreds!.accessKeyId;
          replies.push(sessionReply(replyAkid, now + lifetimeS * 1000));
          break;
        case "nonRecoverableError":
          replies.push(nonRecoverableReply(code!));
          break;
        case "error":
          // NOT_RUNNING: nothing listens on the path.
          process.env.AWS_CREDENTIAL_DAEMON_SOCKET = join(dir, "not-running.sock");
          break;
      }

      const remainingS = cachedCreds ? (cachedCreds.expiresAtMs - now) / 1000 : undefined;
      const inAdvisoryWindow =
        cachedError === undefined &&
        remainingS !== undefined &&
        remainingS >= MANDATORY_WINDOW_S &&
        remainingS < cachedCreds!.advisoryWindowS;

      const before = fetches();
      const warningsBefore = logger.warn.mock.calls.length;
      let outcome = await call();
      await settle();
      // An advisory refresh runs in the background: its result reaches the next call.
      if (
        inAdvisoryWindow &&
        outcome.credentials?.accessKeyId === cachedCreds?.accessKeyId &&
        (step.expected.result === "newCredentials" || step.expected.result === "nonRecoverableError")
      ) {
        outcome = await call();
        await settle();
      }
      process.env.AWS_CREDENTIAL_DAEMON_SOCKET = socketPath;

      expect(fetches() - before, `${where}: daemon contacted`).toBe(step.expected.sourceContacted ? 1 : 0);
      expect(replies, `${where}: every scripted reply was used`).toEqual([]);

      switch (step.expected.result) {
        case "newCredentials":
          expect(outcome.error, where).toBeUndefined();
          expect(outcome.credentials!.accessKeyId, where).toBe(replyAkid);
          expect(outcome.credentials!.expiration, where).toEqual(new Date(replyExpiresAtMs!));
          cachedCreds = {
            accessKeyId: replyAkid!,
            expiresAtMs: replyExpiresAtMs!,
            advisoryWindowS: advisoryWindowFor((replyExpiresAtMs! - now) / 1000),
          };
          cachedError = undefined;
          break;
        case "cachedCredentials": {
          expect(outcome.error, where).toBeUndefined();
          expect(outcome.credentials!.accessKeyId, where).toBe(cachedCreds!.accessKeyId);
          // A failed refresh logs the backoff warning; a cached or rate-limited call logs nothing.
          const warnings = logger.warn.mock.calls.slice(warningsBefore).map(([message]) => String(message));
          if (step.response === undefined) {
            expect(warnings, `${where}: no refresh failure`).toEqual([]);
          } else {
            expect(warnings, `${where}: one refresh failure`).toHaveLength(1);
            if (step.response === "error") {
              expect(warnings[0], `${where}: the failure is NOT_RUNNING`).toContain("not-running.sock");
            }
            const backoffS = testCase.given.refreshBackoffSeconds;
            if (backoffS !== undefined) {
              expect(warnings[0], `${where}: the backoff`).toContain(`after ${backoffS} seconds`);
            }
          }
          break;
        }
        case "noCredentialsError":
          expect(outcome.error, where).toMatchObject({ code: "NOT_RUNNING", tryNextLink: false });
          break;
        case "nonRecoverableError":
          expect(outcome.error, where).toMatchObject({ name: "CredentialDaemonProviderError", code });
          cachedError = code;
          break;
      }

      if (step.expected.advisoryWindowSeconds !== undefined && index === testCase.steps.length - 1) {
        // Just outside the window: no refresh. Just inside: a refresh.
        now = replyExpiresAtMs! - step.expected.advisoryWindowSeconds * 1000;
        const outside = fetches();
        await call();
        await settle();
        expect(fetches() - outside, `${where}: refresh just outside the advisory window`).toBe(0);
        now += 1000;
        replies.push(sessionReply(`ASIAWINDOW${++akidCounter}`, now + SIX_HOURS_S * 1000));
        await call();
        await settle();
        expect(fetches() - outside, `${where}: refresh just inside the advisory window`).toBe(1);
      }
    }
    expect(unexpectedRequests).toEqual([]);
  });
});
