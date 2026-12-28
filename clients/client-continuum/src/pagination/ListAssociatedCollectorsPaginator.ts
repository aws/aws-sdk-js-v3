// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociatedCollectorsCommand,
  ListAssociatedCollectorsCommandInput,
  ListAssociatedCollectorsCommandOutput,
} from "../commands/ListAssociatedCollectorsCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociatedCollectors: (
  config: ContinuumPaginationConfiguration,
  input: ListAssociatedCollectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociatedCollectorsCommandOutput, NonNullable<ListAssociatedCollectorsCommandOutput["associatedCollectors"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListAssociatedCollectorsCommandInput,
  ListAssociatedCollectorsCommandOutput,
  NonNullable<ListAssociatedCollectorsCommandOutput["associatedCollectors"]>[number]
>(ContinuumClient, ListAssociatedCollectorsCommand, "nextToken", "nextToken", "maxResults", "associatedCollectors");
