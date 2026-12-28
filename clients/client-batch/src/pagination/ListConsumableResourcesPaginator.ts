// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  ListConsumableResourcesCommand,
  ListConsumableResourcesCommandInput,
  ListConsumableResourcesCommandOutput,
} from "../commands/ListConsumableResourcesCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConsumableResources: (
  config: BatchPaginationConfiguration,
  input: ListConsumableResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConsumableResourcesCommandOutput, NonNullable<ListConsumableResourcesCommandOutput["consumableResources"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  ListConsumableResourcesCommandInput,
  ListConsumableResourcesCommandOutput,
  NonNullable<ListConsumableResourcesCommandOutput["consumableResources"]>[number]
>(BatchClient, ListConsumableResourcesCommand, "nextToken", "nextToken", "maxResults", "consumableResources");
