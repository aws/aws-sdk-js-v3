// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBatchJobExecutionsCommand,
  ListBatchJobExecutionsCommandInput,
  ListBatchJobExecutionsCommandOutput,
} from "../commands/ListBatchJobExecutionsCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBatchJobExecutions: (
  config: M2PaginationConfiguration,
  input: ListBatchJobExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBatchJobExecutionsCommandOutput, NonNullable<ListBatchJobExecutionsCommandOutput["batchJobExecutions"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListBatchJobExecutionsCommandInput,
  ListBatchJobExecutionsCommandOutput,
  NonNullable<ListBatchJobExecutionsCommandOutput["batchJobExecutions"]>[number]
>(M2Client, ListBatchJobExecutionsCommand, "nextToken", "nextToken", "maxResults", "batchJobExecutions");
