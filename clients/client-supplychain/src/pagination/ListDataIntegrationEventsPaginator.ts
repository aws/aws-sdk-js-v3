// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataIntegrationEventsCommand,
  ListDataIntegrationEventsCommandInput,
  ListDataIntegrationEventsCommandOutput,
} from "../commands/ListDataIntegrationEventsCommand";
import { SupplyChainClient } from "../SupplyChainClient";
import type { SupplyChainPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataIntegrationEvents: (
  config: SupplyChainPaginationConfiguration,
  input: ListDataIntegrationEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataIntegrationEventsCommandOutput, NonNullable<ListDataIntegrationEventsCommandOutput["events"]>[number]> = createPaginator<
  SupplyChainPaginationConfiguration,
  ListDataIntegrationEventsCommandInput,
  ListDataIntegrationEventsCommandOutput,
  NonNullable<ListDataIntegrationEventsCommandOutput["events"]>[number]
>(SupplyChainClient, ListDataIntegrationEventsCommand, "nextToken", "nextToken", "maxResults", "events");
