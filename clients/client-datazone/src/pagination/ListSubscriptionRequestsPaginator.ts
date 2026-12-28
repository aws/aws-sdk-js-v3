// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscriptionRequestsCommand,
  ListSubscriptionRequestsCommandInput,
  ListSubscriptionRequestsCommandOutput,
} from "../commands/ListSubscriptionRequestsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptionRequests: (
  config: DataZonePaginationConfiguration,
  input: ListSubscriptionRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionRequestsCommandOutput, NonNullable<ListSubscriptionRequestsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListSubscriptionRequestsCommandInput,
  ListSubscriptionRequestsCommandOutput,
  NonNullable<ListSubscriptionRequestsCommandOutput["items"]>[number]
>(DataZoneClient, ListSubscriptionRequestsCommand, "nextToken", "nextToken", "maxResults", "items");
