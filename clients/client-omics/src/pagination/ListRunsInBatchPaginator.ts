// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRunsInBatchCommand,
  ListRunsInBatchCommandInput,
  ListRunsInBatchCommandOutput,
} from "../commands/ListRunsInBatchCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRunsInBatch: (
  config: OmicsPaginationConfiguration,
  input: ListRunsInBatchCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRunsInBatchCommandOutput, NonNullable<ListRunsInBatchCommandOutput["runs"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListRunsInBatchCommandInput,
  ListRunsInBatchCommandOutput,
  NonNullable<ListRunsInBatchCommandOutput["runs"]>[number]
>(OmicsClient, ListRunsInBatchCommand, "startingToken", "nextToken", "maxItems", "runs");
