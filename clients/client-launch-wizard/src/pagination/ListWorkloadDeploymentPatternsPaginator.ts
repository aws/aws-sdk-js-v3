// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkloadDeploymentPatternsCommand,
  ListWorkloadDeploymentPatternsCommandInput,
  ListWorkloadDeploymentPatternsCommandOutput,
} from "../commands/ListWorkloadDeploymentPatternsCommand";
import { LaunchWizardClient } from "../LaunchWizardClient";
import type { LaunchWizardPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadDeploymentPatterns: (
  config: LaunchWizardPaginationConfiguration,
  input: ListWorkloadDeploymentPatternsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadDeploymentPatternsCommandOutput, NonNullable<ListWorkloadDeploymentPatternsCommandOutput["workloadDeploymentPatterns"]>[number]> = createPaginator<
  LaunchWizardPaginationConfiguration,
  ListWorkloadDeploymentPatternsCommandInput,
  ListWorkloadDeploymentPatternsCommandOutput,
  NonNullable<ListWorkloadDeploymentPatternsCommandOutput["workloadDeploymentPatterns"]>[number]
>(LaunchWizardClient, ListWorkloadDeploymentPatternsCommand, "nextToken", "nextToken", "maxResults", "workloadDeploymentPatterns");
