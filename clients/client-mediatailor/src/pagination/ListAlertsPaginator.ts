// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAlertsCommand, ListAlertsCommandInput, ListAlertsCommandOutput } from "../commands/ListAlertsCommand";
import { MediaTailorClient } from "../MediaTailorClient";
import type { MediaTailorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAlerts: (
  config: MediaTailorPaginationConfiguration,
  input: ListAlertsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAlertsCommandOutput, NonNullable<ListAlertsCommandOutput["Items"]>[number]> = createPaginator<
  MediaTailorPaginationConfiguration,
  ListAlertsCommandInput,
  ListAlertsCommandOutput,
  NonNullable<ListAlertsCommandOutput["Items"]>[number]
>(MediaTailorClient, ListAlertsCommand, "NextToken", "NextToken", "MaxResults", "Items");
