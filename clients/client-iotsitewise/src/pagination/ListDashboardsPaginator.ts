// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDashboardsCommand,
  ListDashboardsCommandInput,
  ListDashboardsCommandOutput,
} from "../commands/ListDashboardsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDashboards: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListDashboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDashboardsCommandOutput, NonNullable<ListDashboardsCommandOutput["dashboardSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListDashboardsCommandInput,
  ListDashboardsCommandOutput,
  NonNullable<ListDashboardsCommandOutput["dashboardSummaries"]>[number]
>(IoTSiteWiseClient, ListDashboardsCommand, "nextToken", "nextToken", "maxResults", "dashboardSummaries");
