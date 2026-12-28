// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMDashboardsClient } from "../BCMDashboardsClient";
import {
  ListDashboardsCommand,
  ListDashboardsCommandInput,
  ListDashboardsCommandOutput,
} from "../commands/ListDashboardsCommand";
import type { BCMDashboardsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDashboards: (
  config: BCMDashboardsPaginationConfiguration,
  input: ListDashboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDashboardsCommandOutput, NonNullable<ListDashboardsCommandOutput["dashboards"]>[number]> = createPaginator<
  BCMDashboardsPaginationConfiguration,
  ListDashboardsCommandInput,
  ListDashboardsCommandOutput,
  NonNullable<ListDashboardsCommandOutput["dashboards"]>[number]
>(BCMDashboardsClient, ListDashboardsCommand, "nextToken", "nextToken", "maxResults", "dashboards");
