// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListQueuesCommand, ListQueuesCommandInput, ListQueuesCommandOutput } from "../commands/ListQueuesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueues: (
  config: ConnectPaginationConfiguration,
  input: ListQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueuesCommandOutput, NonNullable<ListQueuesCommandOutput["QueueSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListQueuesCommandInput,
  ListQueuesCommandOutput,
  NonNullable<ListQueuesCommandOutput["QueueSummaryList"]>[number]
>(ConnectClient, ListQueuesCommand, "NextToken", "NextToken", "MaxResults", "QueueSummaryList");
