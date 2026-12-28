// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeploymentPatternVersionsCommand,
  ListDeploymentPatternVersionsCommandInput,
  ListDeploymentPatternVersionsCommandOutput,
} from "../commands/ListDeploymentPatternVersionsCommand";
import { LaunchWizardClient } from "../LaunchWizardClient";
import type { LaunchWizardPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentPatternVersions: (
  config: LaunchWizardPaginationConfiguration,
  input: ListDeploymentPatternVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentPatternVersionsCommandOutput, NonNullable<ListDeploymentPatternVersionsCommandOutput["deploymentPatternVersions"]>[number]> = createPaginator<
  LaunchWizardPaginationConfiguration,
  ListDeploymentPatternVersionsCommandInput,
  ListDeploymentPatternVersionsCommandOutput,
  NonNullable<ListDeploymentPatternVersionsCommandOutput["deploymentPatternVersions"]>[number]
>(LaunchWizardClient, ListDeploymentPatternVersionsCommand, "nextToken", "nextToken", "maxResults", "deploymentPatternVersions");
