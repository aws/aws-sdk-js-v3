// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectorsCommand,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
} from "../commands/ListConnectorsCommand";
import { PcaConnectorScepClient } from "../PcaConnectorScepClient";
import type { PcaConnectorScepPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectors: (
  config: PcaConnectorScepPaginationConfiguration,
  input: ListConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectorsCommandOutput, NonNullable<ListConnectorsCommandOutput["Connectors"]>[number]> = createPaginator<
  PcaConnectorScepPaginationConfiguration,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
  NonNullable<ListConnectorsCommandOutput["Connectors"]>[number]
>(PcaConnectorScepClient, ListConnectorsCommand, "NextToken", "NextToken", "MaxResults", "Connectors");
