// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListDataSubscriptionsCommandOutput> = createPaginator<
  PartnerCentralAnalyticsPaginationConfiguration,
  ListDataSubscriptionsCommandInput,
  ListDataSubscriptionsCommandOutput
>(PartnerCentralAnalyticsClient, ListDataSubscriptionsCommand, "nextToken", "nextToken", "maxResults");
