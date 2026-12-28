// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventBusesCommand,
  ListEventBusesCommandInput,
  ListEventBusesCommandOutput,
} from "../commands/ListEventBusesCommand";
import { EventBridgeV2Client } from "../EventBridgeV2Client";
import type { EventBridgeV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventBuses: (
  config: EventBridgeV2PaginationConfiguration,
  input: ListEventBusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventBusesCommandOutput, NonNullable<ListEventBusesCommandOutput["EventBuses"]>[number]> = createPaginator<
  EventBridgeV2PaginationConfiguration,
  ListEventBusesCommandInput,
  ListEventBusesCommandOutput,
  NonNullable<ListEventBusesCommandOutput["EventBuses"]>[number]
>(EventBridgeV2Client, ListEventBusesCommand, "NextToken", "NextToken", "MaxResults", "EventBuses");
