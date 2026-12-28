// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListQueuesCommand, ListQueuesCommandInput, ListQueuesCommandOutput } from "../commands/ListQueuesCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueues: (
  config: DeadlinePaginationConfiguration,
  input: ListQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueuesCommandOutput, NonNullable<ListQueuesCommandOutput["queues"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListQueuesCommandInput,
  ListQueuesCommandOutput,
  NonNullable<ListQueuesCommandOutput["queues"]>[number]
>(DeadlineClient, ListQueuesCommand, "nextToken", "nextToken", "maxResults", "queues");
