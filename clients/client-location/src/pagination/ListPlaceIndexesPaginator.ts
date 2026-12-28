// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPlaceIndexesCommand,
  ListPlaceIndexesCommandInput,
  ListPlaceIndexesCommandOutput,
} from "../commands/ListPlaceIndexesCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlaceIndexes: (
  config: LocationPaginationConfiguration,
  input: ListPlaceIndexesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlaceIndexesCommandOutput, NonNullable<ListPlaceIndexesCommandOutput["Entries"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListPlaceIndexesCommandInput,
  ListPlaceIndexesCommandOutput,
  NonNullable<ListPlaceIndexesCommandOutput["Entries"]>[number]
>(LocationClient, ListPlaceIndexesCommand, "NextToken", "NextToken", "MaxResults", "Entries");
