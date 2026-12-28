// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListScopesCommand, ListScopesCommandInput, ListScopesCommandOutput } from "../commands/ListScopesCommand";
import { NetworkFlowMonitorClient } from "../NetworkFlowMonitorClient";
import type { NetworkFlowMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScopes: (
  config: NetworkFlowMonitorPaginationConfiguration,
  input: ListScopesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScopesCommandOutput, NonNullable<ListScopesCommandOutput["scopes"]>[number]> = createPaginator<
  NetworkFlowMonitorPaginationConfiguration,
  ListScopesCommandInput,
  ListScopesCommandOutput,
  NonNullable<ListScopesCommandOutput["scopes"]>[number]
>(NetworkFlowMonitorClient, ListScopesCommand, "nextToken", "nextToken", "maxResults", "scopes");
