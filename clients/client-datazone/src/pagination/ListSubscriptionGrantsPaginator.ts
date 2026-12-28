// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscriptionGrantsCommand,
  ListSubscriptionGrantsCommandInput,
  ListSubscriptionGrantsCommandOutput,
} from "../commands/ListSubscriptionGrantsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptionGrants: (
  config: DataZonePaginationConfiguration,
  input: ListSubscriptionGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionGrantsCommandOutput, NonNullable<ListSubscriptionGrantsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListSubscriptionGrantsCommandInput,
  ListSubscriptionGrantsCommandOutput,
  NonNullable<ListSubscriptionGrantsCommandOutput["items"]>[number]
>(DataZoneClient, ListSubscriptionGrantsCommand, "nextToken", "nextToken", "maxResults", "items");
