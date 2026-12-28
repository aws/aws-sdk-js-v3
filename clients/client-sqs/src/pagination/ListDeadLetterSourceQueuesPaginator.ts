// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeadLetterSourceQueuesCommand,
  ListDeadLetterSourceQueuesCommandInput,
  ListDeadLetterSourceQueuesCommandOutput,
} from "../commands/ListDeadLetterSourceQueuesCommand";
import { SQSClient } from "../SQSClient";
import type { SQSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeadLetterSourceQueues: (
  config: SQSPaginationConfiguration,
  input: ListDeadLetterSourceQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeadLetterSourceQueuesCommandOutput, NonNullable<ListDeadLetterSourceQueuesCommandOutput["queueUrls"]>[number]> = createPaginator<
  SQSPaginationConfiguration,
  ListDeadLetterSourceQueuesCommandInput,
  ListDeadLetterSourceQueuesCommandOutput,
  NonNullable<ListDeadLetterSourceQueuesCommandOutput["queueUrls"]>[number]
>(SQSClient, ListDeadLetterSourceQueuesCommand, "NextToken", "NextToken", "MaxResults", "queueUrls");
