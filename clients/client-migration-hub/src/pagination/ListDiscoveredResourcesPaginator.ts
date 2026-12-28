// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDiscoveredResourcesCommand,
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput,
} from "../commands/ListDiscoveredResourcesCommand";
import { MigrationHubClient } from "../MigrationHubClient";
import type { MigrationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoveredResources: (
  config: MigrationHubPaginationConfiguration,
  input: ListDiscoveredResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDiscoveredResourcesCommandOutput, NonNullable<ListDiscoveredResourcesCommandOutput["DiscoveredResourceList"]>[number]> = createPaginator<
  MigrationHubPaginationConfiguration,
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput,
  NonNullable<ListDiscoveredResourcesCommandOutput["DiscoveredResourceList"]>[number]
>(MigrationHubClient, ListDiscoveredResourcesCommand, "NextToken", "NextToken", "MaxResults", "DiscoveredResourceList");
