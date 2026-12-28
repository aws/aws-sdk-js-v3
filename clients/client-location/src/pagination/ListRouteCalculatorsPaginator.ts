// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRouteCalculatorsCommand,
  ListRouteCalculatorsCommandInput,
  ListRouteCalculatorsCommandOutput,
} from "../commands/ListRouteCalculatorsCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRouteCalculators: (
  config: LocationPaginationConfiguration,
  input: ListRouteCalculatorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRouteCalculatorsCommandOutput, NonNullable<ListRouteCalculatorsCommandOutput["Entries"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListRouteCalculatorsCommandInput,
  ListRouteCalculatorsCommandOutput,
  NonNullable<ListRouteCalculatorsCommandOutput["Entries"]>[number]
>(LocationClient, ListRouteCalculatorsCommand, "NextToken", "NextToken", "MaxResults", "Entries");
