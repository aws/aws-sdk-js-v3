// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscriptionTargetsCommand,
  ListSubscriptionTargetsCommandInput,
  ListSubscriptionTargetsCommandOutput,
} from "../commands/ListSubscriptionTargetsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptionTargets: (
  config: DataZonePaginationConfiguration,
  input: ListSubscriptionTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionTargetsCommandOutput, NonNullable<ListSubscriptionTargetsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListSubscriptionTargetsCommandInput,
  ListSubscriptionTargetsCommandOutput,
  NonNullable<ListSubscriptionTargetsCommandOutput["items"]>[number]
>(DataZoneClient, ListSubscriptionTargetsCommand, "nextToken", "nextToken", "maxResults", "items");
