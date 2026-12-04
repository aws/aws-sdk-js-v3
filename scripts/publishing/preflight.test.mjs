// @ts-check
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { checkReleaseCommit, checkTrustedPublishing, isAtLeast, normalizeRepositoryUrl } from "./preflight.mjs";

const goodPackage = {
  name: "@aws-sdk/core",
  dir: "/repo/packages-internal/core",
  repositoryUrl: "https://github.com/aws/aws-sdk-js-v3.git",
};

const actionsEnv = {
  GITHUB_ACTIONS: "true",
  GITHUB_REPOSITORY: "aws/aws-sdk-js-v3",
  GITHUB_WORKFLOW_REF: "aws/aws-sdk-js-v3/.github/workflows/publish.yml@refs/heads/main",
  GITHUB_EVENT_NAME: "push",
  RUNNER_ENVIRONMENT: "github-hosted",
  ACTIONS_ID_TOKEN_REQUEST_URL: "https://token.actions.githubusercontent.com/token",
};

/**
 * @param {Partial<Parameters<typeof checkTrustedPublishing>[0]>} overrides
 */
const check = (overrides = {}) =>
  checkTrustedPublishing({
    packages: [goodPackage],
    env: actionsEnv,
    confirm: true,
    nodeVersion: "24.1.0",
    getNpmVersion: () => "11.6.0",
    ...overrides,
  });

describe("isAtLeast", () => {
  it("compares versions numerically", () => {
    assert.equal(isAtLeast("22.14.0", "22.14.0"), true);
    assert.equal(isAtLeast("22.13.9", "22.14.0"), false);
    assert.equal(isAtLeast("v24.0.0", "22.14.0"), true);
    assert.equal(isAtLeast("11.10.0", "11.5.1"), true);
    assert.equal(isAtLeast("10.9.7", "11.5.1"), false);
  });
});

describe("normalizeRepositoryUrl", () => {
  it("treats the written forms of the same repository as equal", () => {
    const expected = "github.com/aws/aws-sdk-js-v3";
    for (const url of [
      "https://github.com/aws/aws-sdk-js-v3.git",
      "git+https://github.com/aws/aws-sdk-js-v3.git",
      "git://github.com/aws/aws-sdk-js-v3.git",
      "ssh://git@github.com/aws/aws-sdk-js-v3.git",
      "git@github.com:aws/aws-sdk-js-v3.git",
      "https://github.com/aws/aws-sdk-js-v3",
    ]) {
      assert.equal(normalizeRepositoryUrl(url), expected, url);
    }
  });

  it("keeps different repositories different", () => {
    assert.notEqual(normalizeRepositoryUrl("https://github.com/aws/aws-sdk-js.git"), "github.com/aws/aws-sdk-js-v3");
    assert.equal(normalizeRepositoryUrl(undefined), undefined);
  });
});

describe("checkTrustedPublishing", () => {
  it("passes in a correctly configured workflow run", () => {
    assert.deepEqual(check(), { errors: [], warnings: [] });
  });

  it("reports a package with a different repository url", () => {
    const { errors } = check({
      packages: [goodPackage, { ...goodPackage, name: "@aws-sdk/other", repositoryUrl: "https://github.com/x/y.git" }],
    });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /@aws-sdk\/other/);
  });

  it("reports a package without a repository url", () => {
    const { errors } = check({ packages: [{ ...goodPackage, repositoryUrl: undefined }] });
    assert.equal(errors.length, 1);
  });

  it("checks only the repository urls outside GitHub Actions", () => {
    let npmRead = false;
    const result = check({
      env: {},
      nodeVersion: "18.0.0",
      getNpmVersion: () => {
        npmRead = true;
        return "9.0.0";
      },
    });
    assert.deepEqual(result, { errors: [], warnings: [] });
    assert.equal(npmRead, false);
  });

  it("reports a Node version that is too old", () => {
    const { errors } = check({ nodeVersion: "20.19.0" });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /Node 20\.19\.0/);
  });

  it("reports an npm version that is too old", () => {
    const { errors } = check({ getNpmVersion: () => "10.9.7" });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /npm 10\.9\.7/);
  });

  it("reports a missing id-token permission", () => {
    const { errors } = check({ env: { ...actionsEnv, ACTIONS_ID_TOKEN_REQUEST_URL: undefined } });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /id-token: write/);
  });

  it("reports a self-hosted runner", () => {
    const { errors } = check({ env: { ...actionsEnv, RUNNER_ENVIRONMENT: "self-hosted" } });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /GitHub-hosted/);
  });

  it("reports a different workflow file", () => {
    const { errors } = check({
      env: { ...actionsEnv, GITHUB_WORKFLOW_REF: "aws/aws-sdk-js-v3/.github/workflows/other.yml@refs/heads/main" },
    });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /other\.yml/);
  });

  it("reports a different repository", () => {
    const { errors } = check({ env: { ...actionsEnv, GITHUB_REPOSITORY: "someone/fork" } });
    assert.equal(errors.length, 1);
  });

  it("accepts a different repository in a dry run", () => {
    const { errors } = check({ confirm: false, env: { ...actionsEnv, GITHUB_REPOSITORY: "someone/fork" } });
    assert.deepEqual(errors, []);
  });

  it("keeps the other checks in a dry run in a different repository", () => {
    const { errors } = check({
      confirm: false,
      nodeVersion: "20.0.0",
      packages: [{ ...goodPackage, repositoryUrl: "https://github.com/someone/fork.git" }],
      env: {
        ...actionsEnv,
        GITHUB_REPOSITORY: "someone/fork",
        GITHUB_WORKFLOW_REF: "someone/fork/.github/workflows/other.yml@refs/heads/main",
      },
    });
    assert.equal(errors.length, 3);
  });

  it("rejects a registry override in a real publish", () => {
    const { errors } = check({ env: { ...actionsEnv, NPM_REGISTRY: "http://127.0.0.1:4873" } });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /NPM_REGISTRY/);
  });

  it("accepts a registry override in a dry run", () => {
    const { errors } = check({ confirm: false, env: { ...actionsEnv, NPM_REGISTRY: "http://127.0.0.1:4873" } });
    assert.deepEqual(errors, []);
  });

  it("warns, without failing, on workflow_dispatch", () => {
    const { errors, warnings } = check({ env: { ...actionsEnv, GITHUB_EVENT_NAME: "workflow_dispatch" } });
    assert.deepEqual(errors, []);
    assert.equal(warnings.length, 1);
  });

  it("reports each problem separately", () => {
    const { errors } = check({
      nodeVersion: "20.0.0",
      getNpmVersion: () => "10.0.0",
      env: { ...actionsEnv, ACTIONS_ID_TOKEN_REQUEST_URL: undefined },
    });
    assert.equal(errors.length, 3);
  });
});

describe("checkReleaseCommit", () => {
  const sha = "a".repeat(40);
  const other = "b".repeat(40);

  /**
   * @param {Partial<Parameters<typeof checkReleaseCommit>[0]>} overrides
   */
  const checkCommit = (overrides = {}) =>
    checkReleaseCommit({
      env: { GITHUB_ACTIONS: "true", AWS_SDK_RELEASE_COMMIT: sha },
      confirm: true,
      readCommits: () => ({ head: sha, mainHead: sha }),
      ...overrides,
    });

  it("passes when main and the checkout are at the release commit", () => {
    assert.deepEqual(checkCommit(), []);
  });

  it("checks nothing outside GitHub Actions", () => {
    let read = false;
    const errors = checkCommit({
      env: { AWS_SDK_RELEASE_COMMIT: "not a hash" },
      readCommits: () => {
        read = true;
        return { head: other, mainHead: other };
      },
    });
    assert.deepEqual(errors, []);
    assert.equal(read, false);
  });

  it("requires the hash for a real publish", () => {
    assert.equal(checkCommit({ env: { GITHUB_ACTIONS: "true" } }).length, 1);
  });

  it("allows a dry run without the hash", () => {
    assert.deepEqual(checkCommit({ env: { GITHUB_ACTIONS: "true" }, confirm: false }), []);
  });

  it("rejects anything but a full lowercase hash", () => {
    for (const value of ["v3.1177.0", "abc1234", "A".repeat(40), `${sha} `, "a".repeat(39), "a".repeat(41)]) {
      const errors = checkCommit({ env: { GITHUB_ACTIONS: "true", AWS_SDK_RELEASE_COMMIT: value } });
      assert.equal(errors.length, 1, value);
      assert.match(errors[0], /40-character/);
    }
  });

  it("fails when main has moved past the release commit", () => {
    const errors = checkCommit({ readCommits: () => ({ head: sha, mainHead: other }) });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /head of main is b{40}/);
  });

  it("fails when the checkout is not the release commit", () => {
    const errors = checkCommit({ readCommits: () => ({ head: other, mainHead: sha }) });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /checked-out commit/);
  });

  it("reports both problems when neither matches", () => {
    assert.equal(checkCommit({ readCommits: () => ({ head: other, mainHead: other }) }).length, 2);
  });
});
