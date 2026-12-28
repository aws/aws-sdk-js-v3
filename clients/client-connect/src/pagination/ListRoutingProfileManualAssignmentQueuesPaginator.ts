// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRoutingProfileManualAssignmentQueuesCommand,
  ListRoutingProfileManualAssignmentQueuesCommandInput,
  ListRoutingProfileManualAssignmentQueuesCommandOutput,
} from "../commands/ListRoutingProfileManualAssignmentQueuesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoutingProfileManualAssignmentQueues: (
  config: ConnectPaginationConfiguration,
  input: ListRoutingProfileManualAssignmentQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoutingProfileManualAssignmentQueuesCommandOutput, NonNullable<ListRoutingProfileManualAssignmentQueuesCommandOutput["RoutingProfileManualAssignmentQueueConfigSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListRoutingProfileManualAssignmentQueuesCommandInput,
  ListRoutingProfileManualAssignmentQueuesCommandOutput,
  NonNullable<ListRoutingProfileManualAssignmentQueuesCommandOutput["RoutingProfileManualAssignmentQueueConfigSummaryList"]>[number]
>(ConnectClient, ListRoutingProfileManualAssignmentQueuesCommand, "NextToken", "NextToken", "MaxResults", "RoutingProfileManualAssignmentQueueConfigSummaryList");
