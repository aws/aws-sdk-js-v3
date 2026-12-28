// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListQueuesCommand, ListQueuesCommandInput, ListQueuesCommandOutput } from "../commands/ListQueuesCommand";
import { KinesisClient } from "../KinesisClient";
import type { KinesisPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueues: (
  config: KinesisPaginationConfiguration,
  input: ListQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueuesCommandOutput, NonNullable<ListQueuesCommandOutput["QueueSummaries"]>[number]> = createPaginator<
  KinesisPaginationConfiguration,
  ListQueuesCommandInput,
  ListQueuesCommandOutput,
  NonNullable<ListQueuesCommandOutput["QueueSummaries"]>[number]
>(KinesisClient, ListQueuesCommand, "NextToken", "NextToken", "MaxResults", "QueueSummaries");
