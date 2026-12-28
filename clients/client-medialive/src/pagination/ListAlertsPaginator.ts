// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAlertsCommand, ListAlertsCommandInput, ListAlertsCommandOutput } from "../commands/ListAlertsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAlerts: (
  config: MediaLivePaginationConfiguration,
  input: ListAlertsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAlertsCommandOutput, NonNullable<ListAlertsCommandOutput["Alerts"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListAlertsCommandInput,
  ListAlertsCommandOutput,
  NonNullable<ListAlertsCommandOutput["Alerts"]>[number]
>(MediaLiveClient, ListAlertsCommand, "NextToken", "NextToken", "MaxResults", "Alerts");
