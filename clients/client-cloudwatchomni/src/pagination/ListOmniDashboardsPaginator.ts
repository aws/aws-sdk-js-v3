// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListOmniDashboardsCommand,
  ListOmniDashboardsCommandInput,
  ListOmniDashboardsCommandOutput,
} from "../commands/ListOmniDashboardsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOmniDashboards: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListOmniDashboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOmniDashboardsCommandOutput, NonNullable<ListOmniDashboardsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListOmniDashboardsCommandInput,
  ListOmniDashboardsCommandOutput,
  NonNullable<ListOmniDashboardsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListOmniDashboardsCommand, "nextToken", "nextToken", "maxResults", "items");
