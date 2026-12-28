// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRoutingProfileQueuesCommand,
  ListRoutingProfileQueuesCommandInput,
  ListRoutingProfileQueuesCommandOutput,
} from "../commands/ListRoutingProfileQueuesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoutingProfileQueues: (
  config: ConnectPaginationConfiguration,
  input: ListRoutingProfileQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoutingProfileQueuesCommandOutput, NonNullable<ListRoutingProfileQueuesCommandOutput["RoutingProfileQueueConfigSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListRoutingProfileQueuesCommandInput,
  ListRoutingProfileQueuesCommandOutput,
  NonNullable<ListRoutingProfileQueuesCommandOutput["RoutingProfileQueueConfigSummaryList"]>[number]
>(ConnectClient, ListRoutingProfileQueuesCommand, "NextToken", "NextToken", "MaxResults", "RoutingProfileQueueConfigSummaryList");
