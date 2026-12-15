// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListDataSubscriptionsCommandOutput> = createPaginator<
  MarketplaceReportingPaginationConfiguration,
  ListDataSubscriptionsCommandInput,
  ListDataSubscriptionsCommandOutput
>(MarketplaceReportingClient, ListDataSubscriptionsCommand, "nextToken", "nextToken", "maxResults");
