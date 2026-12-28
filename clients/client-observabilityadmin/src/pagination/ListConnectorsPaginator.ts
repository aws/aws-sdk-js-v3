// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectorsCommand,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
} from "../commands/ListConnectorsCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectors: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectorsCommandOutput, NonNullable<ListConnectorsCommandOutput["ConnectorSummaries"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
  NonNullable<ListConnectorsCommandOutput["ConnectorSummaries"]>[number]
>(ObservabilityAdminClient, ListConnectorsCommand, "NextToken", "NextToken", "MaxResults", "ConnectorSummaries");
