// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListActionConnectorsCommand,
  ListActionConnectorsCommandInput,
  ListActionConnectorsCommandOutput,
} from "../commands/ListActionConnectorsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActionConnectors: (
  config: QuickSightPaginationConfiguration,
  input: ListActionConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActionConnectorsCommandOutput, NonNullable<ListActionConnectorsCommandOutput["ActionConnectorSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListActionConnectorsCommandInput,
  ListActionConnectorsCommandOutput,
  NonNullable<ListActionConnectorsCommandOutput["ActionConnectorSummaries"]>[number]
>(QuickSightClient, ListActionConnectorsCommand, "NextToken", "NextToken", "MaxResults", "ActionConnectorSummaries");
