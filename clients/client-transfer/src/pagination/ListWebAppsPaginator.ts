// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListWebAppsCommand, ListWebAppsCommandInput, ListWebAppsCommandOutput } from "../commands/ListWebAppsCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWebApps: (
  config: TransferPaginationConfiguration,
  input: ListWebAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWebAppsCommandOutput, NonNullable<ListWebAppsCommandOutput["WebApps"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListWebAppsCommandInput,
  ListWebAppsCommandOutput,
  NonNullable<ListWebAppsCommandOutput["WebApps"]>[number]
>(TransferClient, ListWebAppsCommand, "NextToken", "NextToken", "MaxResults", "WebApps");
