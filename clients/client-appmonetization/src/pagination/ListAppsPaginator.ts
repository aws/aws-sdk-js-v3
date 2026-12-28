// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import { ListAppsCommand, ListAppsCommandInput, ListAppsCommandOutput } from "../commands/ListAppsCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApps: (
  config: AppMonetizationPaginationConfiguration,
  input: ListAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppsCommandOutput, NonNullable<ListAppsCommandOutput["apps"]>[number]> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListAppsCommandInput,
  ListAppsCommandOutput,
  NonNullable<ListAppsCommandOutput["apps"]>[number]
>(AppMonetizationClient, ListAppsCommand, "nextToken", "nextToken", "maxResults", "apps");
