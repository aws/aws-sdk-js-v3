// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterAlertsCommand,
  ListClusterAlertsCommandInput,
  ListClusterAlertsCommandOutput,
} from "../commands/ListClusterAlertsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterAlerts: (
  config: MediaLivePaginationConfiguration,
  input: ListClusterAlertsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterAlertsCommandOutput, NonNullable<ListClusterAlertsCommandOutput["Alerts"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListClusterAlertsCommandInput,
  ListClusterAlertsCommandOutput,
  NonNullable<ListClusterAlertsCommandOutput["Alerts"]>[number]
>(MediaLiveClient, ListClusterAlertsCommand, "NextToken", "NextToken", "MaxResults", "Alerts");
