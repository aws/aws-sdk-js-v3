#!/usr/bin/env node

/**
 * This script checks the declared dependencies throughout the entire repo
 * and throws an error if there is are more than one version of a dependency.
 *
 * @example
 * ```
 * There is more than one version of a declared runtime dependency
 * @smithy/middleware-endpoint {
 *   '^1.0.2': '350 locations',
 *   '^1.0.1': [
 *     '@aws-sdk/lib-storage',
 *     '@aws-sdk/middleware-sdk-ec2',
 *     '@aws-sdk/middleware-sdk-rds',
 *     '@aws-sdk/s3-presigned-post',
 *     '@aws-sdk/s3-request-presigner'
 *   ]
 * }
 * ```
 */

const fs = require("node:fs");
const path = require("node:path");
const { listFolders } = require("../utils/list-folders");
const { findWorkspaceReferences, isCanonicalInternalVersion, isPreviewVersion } = require("./canonical-versions");

// Set by the publish script after update:versions:current, when internal dependencies must no longer use workspace:.
const prepublish = process.env.AWS_SDK_PREPUBLISH === "true";

// The validation self-test points this at fixture packages, so its result does not depend on the real tree.
const root = process.env.AWS_SDK_VERSION_CHECK_ROOT ?? path.join(__dirname, "..", "..");

const clients = listFolders(path.join(root, "clients"), false);
const lib = listFolders(path.join(root, "lib"), false);
const packages = listFolders(path.join(root, "packages"), false);
const packagesInternal = listFolders(path.join(root, "packages-internal"), false);
const preview = listFolders(path.join(root, "preview"), false);
const _private = listFolders(path.join(root, "private"), false);

const setCanonicalVersion = process.argv.includes("--set-smithy-version");
const colocatedSmithy = fs.existsSync(path.join(root, "..", "smithy-typescript", "packages"));

const localCanonicalVersions = {};

const clientPackages = [...clients, ..._private.filter((p) => !p.endsWith("-test"))];
const nonClientPackages = [
  ...lib,
  ...packages,
  ...packagesInternal,
  ...preview,
  ..._private.filter((p) => p.endsWith("-test")),
];

for (const pkg of [...clientPackages, ...nonClientPackages]) {
  const pkgJsonPath = path.join(pkg, "package.json");

  // Check if package.json exists before requiring it
  if (!fs.existsSync(pkgJsonPath)) {
    continue;
  }

  const pkgJson = require(pkgJsonPath);
  localCanonicalVersions[pkgJson.name] = pkgJson.version;
}

const deps = {
  /* @namespace/name: {
    [version]: [location, location]
  } */
};

const ignored = ["vitest"];

readPackages(clientPackages);
checkVersions();

for (const pkg of nonClientPackages) {
  const pkgJsonPath = path.join(pkg, "package.json");

  // Check if package.json exists before requiring it
  if (!fs.existsSync(pkgJsonPath)) {
    continue;
  }

  const pkgJson = require(pkgJsonPath);
  const { dependencies = {}, devDependencies = {} } = pkgJson;

  for (const [name, version] of Object.entries(dependencies)) {
    if (version.startsWith("file:")) {
      continue;
    }
    if (name.startsWith("@smithy") && deps[name]) {
      const newVersion = Object.keys(deps[name] ?? {})[0];
      if (newVersion && pkgJson.dependencies[name] !== newVersion) {
        console.log("set", pkgJson.name, "dependencies", name, "to", newVersion);
        pkgJson.dependencies[name] = newVersion;
      }
    } else if (name.startsWith("@smithy")) {
      if (colocatedSmithy && setCanonicalVersion) {
        const pkgFolderName = name.replace("@smithy/", "");
        const canonicalVersion = require(
          path.join(root, "..", "smithy-typescript", "packages", pkgFolderName, "package.json")
        ).version;
        if (pkgJson.dependencies[name] !== `^${canonicalVersion}`) {
          pkgJson.dependencies[name] = `^${canonicalVersion}`;
          console.log("[--set-smithy-version=true] set", pkgJson.name, "dependencies", name, "to", canonicalVersion);
        }
      }
    }
  }

  for (const [name, version] of Object.entries(devDependencies)) {
    if (version.startsWith("file:")) {
      continue;
    }
    if (name.startsWith("@smithy") && deps[name]) {
      const newVersion = Object.keys(deps[name] ?? {})[0];
      if (newVersion && pkgJson.devDependencies[name] !== newVersion) {
        console.log("set", pkgJson.name, "devDependencies", name, "to", newVersion);
        pkgJson.devDependencies[name] = newVersion;
      }
    } else if (name.startsWith("@smithy")) {
      if (colocatedSmithy && setCanonicalVersion) {
        const pkgFolderName = name.replace("@smithy/", "");
        const canonicalVersion = require(
          path.join(root, "..", "smithy-typescript", "packages", pkgFolderName, "package.json")
        ).version;
        if (pkgJson.devDependencies[name] !== `^${canonicalVersion}`) {
          pkgJson.devDependencies[name] = `^${canonicalVersion}`;
          console.log("[--set-smithy-version=true] set", pkgJson.name, "dependencies", name, "to", canonicalVersion);
        }
      }
    }
  }

  fs.writeFileSync(pkgJsonPath, JSON.stringify(pkgJson, null, 2) + "\n", "utf-8");
}

readPackages(nonClientPackages);
checkVersions();

const nonPreviewVersions = preview.flatMap((pkg) => {
  const pkgJsonPath = path.join(pkg, "package.json");
  if (!fs.existsSync(pkgJsonPath)) {
    return [];
  }
  const { name, version } = JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8"));
  return isPreviewVersion(version) ? [] : [`${name}: version ${version} in preview/ must be in the 0.x.y range.`];
});
if (nonPreviewVersions.length > 0) {
  throw new Error(nonPreviewVersions.join("\n"));
}

if (prepublish) {
  const workspaceReferences = [...clientPackages, ...nonClientPackages].flatMap((pkg) => {
    const pkgJsonPath = path.join(pkg, "package.json");
    return fs.existsSync(pkgJsonPath) ? findWorkspaceReferences(JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8"))) : [];
  });
  if (workspaceReferences.length > 0) {
    throw new Error(`Packages still use the workspace protocol:\n  ${workspaceReferences.join("\n  ")}`);
  }
}

function checkVersions() {
  const errors = [];
  const nonCanonicalVersions = [];

  for (const [pkg, versions] of Object.entries(deps)) {
    if (ignored.includes(pkg)) {
      continue;
    }
    // "workspace:^1.2.3" and "workspace:1.2.3" are the same version of an internal package.
    const sameVersion = (v) => (pkg.startsWith("@aws-sdk/") ? v.replace(/^(workspace:)?\^/, "$1") : v);
    const versionCount = new Set(Object.keys(versions).map(sameVersion)).size;
    if (versionCount > 1) {
      console.error("There is more than one version of a declared runtime dependency.");
      console.error(
        pkg,
        Object.entries(versions).reduce((acc, [version, locations]) => {
          acc[version] = locations.length > 20 ? `${locations.length} locations` : locations;
          return acc;
        }, {})
      );
      errors.push(pkg);
    }

    if (pkg.startsWith("@aws-sdk/")) {
      for (const v of Object.keys(versions)) {
        if (!isCanonicalInternalVersion(v, localCanonicalVersions[pkg], prepublish)) {
          nonCanonicalVersions.push(
            `${pkg}: use of ${v} is non-canonical with version in monorepo (${localCanonicalVersions[pkg]}).`
          );
        }
      }
    }
  }

  if (nonCanonicalVersions.length) {
    throw new Error(nonCanonicalVersions.join("\n"));
  }
  if (errors.length) {
    const violations = errors.join(", ");
    throw new Error(violations + " have inconsistent declared versions.");
  }
}

function readPackages(packages) {
  for (const pkg of packages) {
    const pkgJsonPath = path.join(pkg, "package.json");

    // Check if package.json exists before requiring it
    if (!fs.existsSync(pkgJsonPath)) {
      continue;
    }

    const pkgJson = require(pkgJsonPath);
    const { dependencies = {}, devDependencies = {} } = pkgJson;
    for (const [name, version] of Object.entries(dependencies)) {
      if (version.startsWith("file:")) {
        continue;
      }
      deps[name] = deps[name] ?? {};
      deps[name][version] = deps[name][version] ?? [];
      deps[name][version].push(pkgJson.name);
    }

    for (const [name, version] of Object.entries(devDependencies)) {
      if (version.startsWith("file:")) {
        continue;
      }
      deps[name] = deps[name] ?? {};
      deps[name][version] = deps[name][version] ?? [];
      deps[name][version].push(pkgJson.name);
    }
  }
}
