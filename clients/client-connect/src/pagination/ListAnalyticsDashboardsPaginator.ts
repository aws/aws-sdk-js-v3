// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListAnalyticsDashboardsCommand,
  ListAnalyticsDashboardsCommandInput,
  ListAnalyticsDashboardsCommandOutput,
} from "../commands/ListAnalyticsDashboardsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalyticsDashboards: (
  config: ConnectPaginationConfiguration,
  input: ListAnalyticsDashboardsCommandInput,
  ...rest: any[]
) => Paginator<ListAnalyticsDashboardsCommandOutput> = createPaginator<
  ConnectPaginationConfiguration,
  ListAnalyticsDashboardsCommandInput,
  ListAnalyticsDashboardsCommandOutput
>(ConnectClient, ListAnalyticsDashboardsCommand, "NextToken", "NextToken", "MaxResults");
