// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppFabricClient } from "../AppFabricClient";
import {
  ListAppBundlesCommand,
  ListAppBundlesCommandInput,
  ListAppBundlesCommandOutput,
} from "../commands/ListAppBundlesCommand";
import type { AppFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAppBundles: (
  config: AppFabricPaginationConfiguration,
  input: ListAppBundlesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppBundlesCommandOutput, NonNullable<ListAppBundlesCommandOutput["appBundleSummaryList"]>[number]> = createPaginator<
  AppFabricPaginationConfiguration,
  ListAppBundlesCommandInput,
  ListAppBundlesCommandOutput,
  NonNullable<ListAppBundlesCommandOutput["appBundleSummaryList"]>[number]
>(AppFabricClient, ListAppBundlesCommand, "nextToken", "nextToken", "maxResults", "appBundleSummaryList");
