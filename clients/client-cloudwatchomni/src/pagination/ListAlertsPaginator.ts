// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import { ListAlertsCommand, ListAlertsCommandInput, ListAlertsCommandOutput } from "../commands/ListAlertsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAlerts: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListAlertsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAlertsCommandOutput, NonNullable<ListAlertsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListAlertsCommandInput,
  ListAlertsCommandOutput,
  NonNullable<ListAlertsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListAlertsCommand, "nextToken", "nextToken", "maxResults", "items");
