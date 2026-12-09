const fs = require("node:fs");
const path = require("node:path");
const { execSync } = require("node:child_process");

const root = path.join(__dirname, "..");

/**
 * Resolves workspace: ranges of repo packages to file: paths so a directory
 * outside the root workspace can install them.
 *
 * @param {string} projectDir
 */
function yarnInstallLocal(projectDir) {
  const packageJsonPath = path.join(projectDir, "package.json");
  const original = fs.readFileSync(packageJsonPath, "utf-8");
  const packageJson = JSON.parse(original);

  const rootPackageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8"));
  const resolutions = { ...packageJson.resolutions };
  for (const pattern of rootPackageJson.workspaces.packages) {
    const parent = path.join(root, pattern.replace(/\/\*$/, ""));
    if (!fs.existsSync(parent)) {
      continue;
    }
    for (const entry of fs.readdirSync(parent)) {
      const manifest = path.join(parent, entry, "package.json");
      if (fs.existsSync(manifest)) {
        const { name } = JSON.parse(fs.readFileSync(manifest, "utf-8"));
        resolutions[name] ??= `file:${path.relative(projectDir, path.join(parent, entry))}`;
      }
    }
  }
  packageJson.resolutions = resolutions;

  // An empty yarn.lock makes projectDir its own Yarn project instead of a root workspace member.
  fs.writeFileSync(path.join(projectDir, "yarn.lock"), "");
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  try {
    execSync("yarn install --no-immutable", { cwd: projectDir, stdio: "inherit" });
  } finally {
    fs.writeFileSync(packageJsonPath, original);
  }
}

module.exports = { yarnInstallLocal };

if (require.main === module) {
  yarnInstallLocal(process.cwd());
}
