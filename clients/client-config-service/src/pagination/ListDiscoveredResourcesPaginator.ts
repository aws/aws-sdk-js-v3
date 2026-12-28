// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDiscoveredResourcesCommand,
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput,
} from "../commands/ListDiscoveredResourcesCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoveredResources: (
  config: ConfigServicePaginationConfiguration,
  input: ListDiscoveredResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDiscoveredResourcesCommandOutput, NonNullable<ListDiscoveredResourcesCommandOutput["resourceIdentifiers"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput,
  NonNullable<ListDiscoveredResourcesCommandOutput["resourceIdentifiers"]>[number]
>(ConfigServiceClient, ListDiscoveredResourcesCommand, "nextToken", "nextToken", "limit", "resourceIdentifiers");
