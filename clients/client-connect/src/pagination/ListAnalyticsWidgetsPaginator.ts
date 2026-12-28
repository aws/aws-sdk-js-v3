// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAnalyticsWidgetsCommand,
  ListAnalyticsWidgetsCommandInput,
  ListAnalyticsWidgetsCommandOutput,
} from "../commands/ListAnalyticsWidgetsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalyticsWidgets: (
  config: ConnectPaginationConfiguration,
  input: ListAnalyticsWidgetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalyticsWidgetsCommandOutput, NonNullable<ListAnalyticsWidgetsCommandOutput["WidgetSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListAnalyticsWidgetsCommandInput,
  ListAnalyticsWidgetsCommandOutput,
  NonNullable<ListAnalyticsWidgetsCommandOutput["WidgetSummaryList"]>[number]
>(ConnectClient, ListAnalyticsWidgetsCommand, "NextToken", "NextToken", "MaxResults", "WidgetSummaryList");
