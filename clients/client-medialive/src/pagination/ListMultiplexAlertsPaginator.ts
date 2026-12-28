// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMultiplexAlertsCommand,
  ListMultiplexAlertsCommandInput,
  ListMultiplexAlertsCommandOutput,
} from "../commands/ListMultiplexAlertsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMultiplexAlerts: (
  config: MediaLivePaginationConfiguration,
  input: ListMultiplexAlertsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMultiplexAlertsCommandOutput, NonNullable<ListMultiplexAlertsCommandOutput["Alerts"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListMultiplexAlertsCommandInput,
  ListMultiplexAlertsCommandOutput,
  NonNullable<ListMultiplexAlertsCommandOutput["Alerts"]>[number]
>(MediaLiveClient, ListMultiplexAlertsCommand, "NextToken", "NextToken", "MaxResults", "Alerts");
