// @ts-check
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";

import { getWorkspacePaths } from "../utils/getWorkspacePaths.mjs";

export const getDepToCurrentVersionHash = () =>
  getWorkspacePaths().reduce((acc, workspacePath) => {
    const packageJsonPath = join(workspacePath, "package.json");
    const packageJson = JSON.parse(readFileSync(packageJsonPath).toString());

    acc[`@aws-sdk/${basename(workspacePath)}`] = `^${packageJson.version}`;
    return acc;
  }, {});
