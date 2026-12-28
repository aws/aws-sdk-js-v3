// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeploymentConfigurationJobsCommand,
  ListDeploymentConfigurationJobsCommandInput,
  ListDeploymentConfigurationJobsCommandOutput,
} from "../commands/ListDeploymentConfigurationJobsCommand";
import { MarketplaceDeploymentClient } from "../MarketplaceDeploymentClient";
import type { MarketplaceDeploymentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentConfigurationJobs: (
  config: MarketplaceDeploymentPaginationConfiguration,
  input: ListDeploymentConfigurationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentConfigurationJobsCommandOutput, NonNullable<ListDeploymentConfigurationJobsCommandOutput["jobs"]>[number]> = createPaginator<
  MarketplaceDeploymentPaginationConfiguration,
  ListDeploymentConfigurationJobsCommandInput,
  ListDeploymentConfigurationJobsCommandOutput,
  NonNullable<ListDeploymentConfigurationJobsCommandOutput["jobs"]>[number]
>(MarketplaceDeploymentClient, ListDeploymentConfigurationJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
