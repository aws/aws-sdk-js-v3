// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCacheReportsCommand,
  ListCacheReportsCommandInput,
  ListCacheReportsCommandOutput,
} from "../commands/ListCacheReportsCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCacheReports: (
  config: StorageGatewayPaginationConfiguration,
  input: ListCacheReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCacheReportsCommandOutput, NonNullable<ListCacheReportsCommandOutput["CacheReportList"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  ListCacheReportsCommandInput,
  ListCacheReportsCommandOutput,
  NonNullable<ListCacheReportsCommandOutput["CacheReportList"]>[number]
>(StorageGatewayClient, ListCacheReportsCommand, "Marker", "Marker", "", "CacheReportList");
