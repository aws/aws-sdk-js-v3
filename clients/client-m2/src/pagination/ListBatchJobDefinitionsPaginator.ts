// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBatchJobDefinitionsCommand,
  ListBatchJobDefinitionsCommandInput,
  ListBatchJobDefinitionsCommandOutput,
} from "../commands/ListBatchJobDefinitionsCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBatchJobDefinitions: (
  config: M2PaginationConfiguration,
  input: ListBatchJobDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBatchJobDefinitionsCommandOutput, NonNullable<ListBatchJobDefinitionsCommandOutput["batchJobDefinitions"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListBatchJobDefinitionsCommandInput,
  ListBatchJobDefinitionsCommandOutput,
  NonNullable<ListBatchJobDefinitionsCommandOutput["batchJobDefinitions"]>[number]
>(M2Client, ListBatchJobDefinitionsCommand, "nextToken", "nextToken", "maxResults", "batchJobDefinitions");
