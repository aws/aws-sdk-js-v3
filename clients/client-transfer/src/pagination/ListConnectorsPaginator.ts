// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectorsCommand,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
} from "../commands/ListConnectorsCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectors: (
  config: TransferPaginationConfiguration,
  input: ListConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectorsCommandOutput, NonNullable<ListConnectorsCommandOutput["Connectors"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
  NonNullable<ListConnectorsCommandOutput["Connectors"]>[number]
>(TransferClient, ListConnectorsCommand, "NextToken", "NextToken", "MaxResults", "Connectors");
