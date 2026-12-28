// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchActionConnectorsCommand,
  SearchActionConnectorsCommandInput,
  SearchActionConnectorsCommandOutput,
} from "../commands/SearchActionConnectorsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchActionConnectors: (
  config: QuickSightPaginationConfiguration,
  input: SearchActionConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchActionConnectorsCommandOutput, NonNullable<SearchActionConnectorsCommandOutput["ActionConnectorSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchActionConnectorsCommandInput,
  SearchActionConnectorsCommandOutput,
  NonNullable<SearchActionConnectorsCommandOutput["ActionConnectorSummaries"]>[number]
>(QuickSightClient, SearchActionConnectorsCommand, "NextToken", "NextToken", "MaxResults", "ActionConnectorSummaries");
