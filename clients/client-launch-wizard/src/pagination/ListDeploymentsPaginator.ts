// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeploymentsCommand,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
} from "../commands/ListDeploymentsCommand";
import { LaunchWizardClient } from "../LaunchWizardClient";
import type { LaunchWizardPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeployments: (
  config: LaunchWizardPaginationConfiguration,
  input: ListDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentsCommandOutput, NonNullable<ListDeploymentsCommandOutput["deployments"]>[number]> = createPaginator<
  LaunchWizardPaginationConfiguration,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
  NonNullable<ListDeploymentsCommandOutput["deployments"]>[number]
>(LaunchWizardClient, ListDeploymentsCommand, "nextToken", "nextToken", "maxResults", "deployments");
