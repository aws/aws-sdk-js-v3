// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInboundConnectorsCommand,
  ListInboundConnectorsCommandInput,
  ListInboundConnectorsCommandOutput,
} from "../commands/ListInboundConnectorsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInboundConnectors: (
  config: QuickSightPaginationConfiguration,
  input: ListInboundConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInboundConnectorsCommandOutput, NonNullable<ListInboundConnectorsCommandOutput["InboundConnectorSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListInboundConnectorsCommandInput,
  ListInboundConnectorsCommandOutput,
  NonNullable<ListInboundConnectorsCommandOutput["InboundConnectorSummaries"]>[number]
>(QuickSightClient, ListInboundConnectorsCommand, "NextToken", "NextToken", "MaxResults", "InboundConnectorSummaries");
