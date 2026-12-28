// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetMonitorScopeSuggestionsCommand,
  GetMonitorScopeSuggestionsCommandInput,
  GetMonitorScopeSuggestionsCommandOutput,
} from "../commands/GetMonitorScopeSuggestionsCommand";
import { NetworkFlowMonitorClient } from "../NetworkFlowMonitorClient";
import type { NetworkFlowMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetMonitorScopeSuggestions: (
  config: NetworkFlowMonitorPaginationConfiguration,
  input: GetMonitorScopeSuggestionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetMonitorScopeSuggestionsCommandOutput, NonNullable<GetMonitorScopeSuggestionsCommandOutput["accountsToAdd"]>[number]> = createPaginator<
  NetworkFlowMonitorPaginationConfiguration,
  GetMonitorScopeSuggestionsCommandInput,
  GetMonitorScopeSuggestionsCommandOutput,
  NonNullable<GetMonitorScopeSuggestionsCommandOutput["accountsToAdd"]>[number]
>(NetworkFlowMonitorClient, GetMonitorScopeSuggestionsCommand, "nextToken", "nextToken", "maxResults", "accountsToAdd");
