// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTaskExecutionsCommand,
  ListTaskExecutionsCommandInput,
  ListTaskExecutionsCommandOutput,
} from "../commands/ListTaskExecutionsCommand";
import { DataSyncClient } from "../DataSyncClient";
import type { DataSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTaskExecutions: (
  config: DataSyncPaginationConfiguration,
  input: ListTaskExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTaskExecutionsCommandOutput, NonNullable<ListTaskExecutionsCommandOutput["TaskExecutions"]>[number]> = createPaginator<
  DataSyncPaginationConfiguration,
  ListTaskExecutionsCommandInput,
  ListTaskExecutionsCommandOutput,
  NonNullable<ListTaskExecutionsCommandOutput["TaskExecutions"]>[number]
>(DataSyncClient, ListTaskExecutionsCommand, "NextToken", "NextToken", "MaxResults", "TaskExecutions");
