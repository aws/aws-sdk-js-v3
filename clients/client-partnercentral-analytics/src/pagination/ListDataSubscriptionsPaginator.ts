// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSubscriptionsCommand,
  ListDataSubscriptionsCommandInput,
  ListDataSubscriptionsCommandOutput,
} from "../commands/ListDataSubscriptionsCommand";
import { PartnerCentralAnalyticsClient } from "../PartnerCentralAnalyticsClient";
import type { PartnerCentralAnalyticsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSubscriptions: (
  config: PartnerCentralAnalyticsPaginationConfiguration,
  input: ListDataSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSubscriptionsCommandOutput, NonNullable<ListDataSubscriptionsCommandOutput["dataSubscriptions"]>[number]> = createPaginator<
  PartnerCentralAnalyticsPaginationConfiguration,
  ListDataSubscriptionsCommandInput,
  ListDataSubscriptionsCommandOutput,
  NonNullable<ListDataSubscriptionsCommandOutput["dataSubscriptions"]>[number]
>(PartnerCentralAnalyticsClient, ListDataSubscriptionsCommand, "nextToken", "nextToken", "maxResults", "dataSubscriptions");
