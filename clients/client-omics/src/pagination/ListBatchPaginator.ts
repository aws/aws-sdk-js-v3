// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBatchCommand, ListBatchCommandInput, ListBatchCommandOutput } from "../commands/ListBatchCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBatch: (
  config: OmicsPaginationConfiguration,
  input: ListBatchCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBatchCommandOutput, NonNullable<ListBatchCommandOutput["items"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListBatchCommandInput,
  ListBatchCommandOutput,
  NonNullable<ListBatchCommandOutput["items"]>[number]
>(OmicsClient, ListBatchCommand, "startingToken", "nextToken", "maxItems", "items");
