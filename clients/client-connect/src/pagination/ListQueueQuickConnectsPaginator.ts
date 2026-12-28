// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQueueQuickConnectsCommand,
  ListQueueQuickConnectsCommandInput,
  ListQueueQuickConnectsCommandOutput,
} from "../commands/ListQueueQuickConnectsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueueQuickConnects: (
  config: ConnectPaginationConfiguration,
  input: ListQueueQuickConnectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueueQuickConnectsCommandOutput, NonNullable<ListQueueQuickConnectsCommandOutput["QuickConnectSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListQueueQuickConnectsCommandInput,
  ListQueueQuickConnectsCommandOutput,
  NonNullable<ListQueueQuickConnectsCommandOutput["QuickConnectSummaryList"]>[number]
>(ConnectClient, ListQueueQuickConnectsCommand, "NextToken", "NextToken", "MaxResults", "QuickConnectSummaryList");
