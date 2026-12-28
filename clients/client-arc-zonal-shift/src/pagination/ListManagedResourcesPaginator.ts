// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCZonalShiftClient } from "../ARCZonalShiftClient";
import {
  ListManagedResourcesCommand,
  ListManagedResourcesCommandInput,
  ListManagedResourcesCommandOutput,
} from "../commands/ListManagedResourcesCommand";
import type { ARCZonalShiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedResources: (
  config: ARCZonalShiftPaginationConfiguration,
  input: ListManagedResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedResourcesCommandOutput, NonNullable<ListManagedResourcesCommandOutput["items"]>[number]> = createPaginator<
  ARCZonalShiftPaginationConfiguration,
  ListManagedResourcesCommandInput,
  ListManagedResourcesCommandOutput,
  NonNullable<ListManagedResourcesCommandOutput["items"]>[number]
>(ARCZonalShiftClient, ListManagedResourcesCommand, "nextToken", "nextToken", "maxResults", "items");
