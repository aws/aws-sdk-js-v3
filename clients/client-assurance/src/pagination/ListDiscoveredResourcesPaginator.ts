// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListDiscoveredResourcesCommand,
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput,
} from "../commands/ListDiscoveredResourcesCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoveredResources: (
  config: AssurancePaginationConfiguration,
  input: ListDiscoveredResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDiscoveredResourcesCommandOutput, NonNullable<ListDiscoveredResourcesCommandOutput["resourceIdentifiers"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput,
  NonNullable<ListDiscoveredResourcesCommandOutput["resourceIdentifiers"]>[number]
>(AssuranceClient, ListDiscoveredResourcesCommand, "nextToken", "nextToken", "maxResults", "resourceIdentifiers");
