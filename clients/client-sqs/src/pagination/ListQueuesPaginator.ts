// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListQueuesCommand, ListQueuesCommandInput, ListQueuesCommandOutput } from "../commands/ListQueuesCommand";
import { SQSClient } from "../SQSClient";
import type { SQSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueues: (
  config: SQSPaginationConfiguration,
  input: ListQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueuesCommandOutput, NonNullable<ListQueuesCommandOutput["QueueUrls"]>[number]> = createPaginator<
  SQSPaginationConfiguration,
  ListQueuesCommandInput,
  ListQueuesCommandOutput,
  NonNullable<ListQueuesCommandOutput["QueueUrls"]>[number]
>(SQSClient, ListQueuesCommand, "NextToken", "NextToken", "MaxResults", "QueueUrls");
