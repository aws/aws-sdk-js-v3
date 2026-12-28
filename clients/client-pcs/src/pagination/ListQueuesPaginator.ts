// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListQueuesCommand, ListQueuesCommandInput, ListQueuesCommandOutput } from "../commands/ListQueuesCommand";
import { PCSClient } from "../PCSClient";
import type { PCSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueues: (
  config: PCSPaginationConfiguration,
  input: ListQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueuesCommandOutput, NonNullable<ListQueuesCommandOutput["queues"]>[number]> = createPaginator<
  PCSPaginationConfiguration,
  ListQueuesCommandInput,
  ListQueuesCommandOutput,
  NonNullable<ListQueuesCommandOutput["queues"]>[number]
>(PCSClient, ListQueuesCommand, "nextToken", "nextToken", "maxResults", "queues");
