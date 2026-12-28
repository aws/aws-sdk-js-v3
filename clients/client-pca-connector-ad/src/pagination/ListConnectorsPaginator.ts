// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectorsCommand,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
} from "../commands/ListConnectorsCommand";
import { PcaConnectorAdClient } from "../PcaConnectorAdClient";
import type { PcaConnectorAdPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectors: (
  config: PcaConnectorAdPaginationConfiguration,
  input: ListConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectorsCommandOutput, NonNullable<ListConnectorsCommandOutput["Connectors"]>[number]> = createPaginator<
  PcaConnectorAdPaginationConfiguration,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
  NonNullable<ListConnectorsCommandOutput["Connectors"]>[number]
>(PcaConnectorAdClient, ListConnectorsCommand, "NextToken", "NextToken", "MaxResults", "Connectors");
