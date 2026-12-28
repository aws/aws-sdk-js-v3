// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSubscriptionsCommand,
  ListDataSubscriptionsCommandInput,
  ListDataSubscriptionsCommandOutput,
} from "../commands/ListDataSubscriptionsCommand";
import { MarketplaceReportingClient } from "../MarketplaceReportingClient";
import type { MarketplaceReportingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSubscriptions: (
  config: MarketplaceReportingPaginationConfiguration,
  input: ListDataSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSubscriptionsCommandOutput, NonNullable<ListDataSubscriptionsCommandOutput["dataSubscriptions"]>[number]> = createPaginator<
  MarketplaceReportingPaginationConfiguration,
  ListDataSubscriptionsCommandInput,
  ListDataSubscriptionsCommandOutput,
  NonNullable<ListDataSubscriptionsCommandOutput["dataSubscriptions"]>[number]
>(MarketplaceReportingClient, ListDataSubscriptionsCommand, "nextToken", "nextToken", "maxResults", "dataSubscriptions");
