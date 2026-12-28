// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMDashboardsClient } from "../BCMDashboardsClient";
import {
  ListScheduledReportsCommand,
  ListScheduledReportsCommandInput,
  ListScheduledReportsCommandOutput,
} from "../commands/ListScheduledReportsCommand";
import type { BCMDashboardsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScheduledReports: (
  config: BCMDashboardsPaginationConfiguration,
  input: ListScheduledReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScheduledReportsCommandOutput, NonNullable<ListScheduledReportsCommandOutput["scheduledReports"]>[number]> = createPaginator<
  BCMDashboardsPaginationConfiguration,
  ListScheduledReportsCommandInput,
  ListScheduledReportsCommandOutput,
  NonNullable<ListScheduledReportsCommandOutput["scheduledReports"]>[number]
>(BCMDashboardsClient, ListScheduledReportsCommand, "nextToken", "nextToken", "maxResults", "scheduledReports");
