// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAggregateDiscoveredResourcesCommand,
  ListAggregateDiscoveredResourcesCommandInput,
  ListAggregateDiscoveredResourcesCommandOutput,
} from "../commands/ListAggregateDiscoveredResourcesCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAggregateDiscoveredResources: (
  config: ConfigServicePaginationConfiguration,
  input: ListAggregateDiscoveredResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAggregateDiscoveredResourcesCommandOutput, NonNullable<ListAggregateDiscoveredResourcesCommandOutput["ResourceIdentifiers"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  ListAggregateDiscoveredResourcesCommandInput,
  ListAggregateDiscoveredResourcesCommandOutput,
  NonNullable<ListAggregateDiscoveredResourcesCommandOutput["ResourceIdentifiers"]>[number]
>(ConfigServiceClient, ListAggregateDiscoveredResourcesCommand, "NextToken", "NextToken", "Limit", "ResourceIdentifiers");
