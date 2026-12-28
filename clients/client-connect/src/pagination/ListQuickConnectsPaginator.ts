// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQuickConnectsCommand,
  ListQuickConnectsCommandInput,
  ListQuickConnectsCommandOutput,
} from "../commands/ListQuickConnectsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQuickConnects: (
  config: ConnectPaginationConfiguration,
  input: ListQuickConnectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQuickConnectsCommandOutput, NonNullable<ListQuickConnectsCommandOutput["QuickConnectSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListQuickConnectsCommandInput,
  ListQuickConnectsCommandOutput,
  NonNullable<ListQuickConnectsCommandOutput["QuickConnectSummaryList"]>[number]
>(ConnectClient, ListQuickConnectsCommand, "NextToken", "NextToken", "MaxResults", "QuickConnectSummaryList");
