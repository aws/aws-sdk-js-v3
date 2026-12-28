// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInternetEventsCommand,
  ListInternetEventsCommandInput,
  ListInternetEventsCommandOutput,
} from "../commands/ListInternetEventsCommand";
import { InternetMonitorClient } from "../InternetMonitorClient";
import type { InternetMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInternetEvents: (
  config: InternetMonitorPaginationConfiguration,
  input: ListInternetEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInternetEventsCommandOutput, NonNullable<ListInternetEventsCommandOutput["InternetEvents"]>[number]> = createPaginator<
  InternetMonitorPaginationConfiguration,
  ListInternetEventsCommandInput,
  ListInternetEventsCommandOutput,
  NonNullable<ListInternetEventsCommandOutput["InternetEvents"]>[number]
>(InternetMonitorClient, ListInternetEventsCommand, "NextToken", "NextToken", "MaxResults", "InternetEvents");
