// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSourceLocationsCommand,
  ListSourceLocationsCommandInput,
  ListSourceLocationsCommandOutput,
} from "../commands/ListSourceLocationsCommand";
import { MediaTailorClient } from "../MediaTailorClient";
import type { MediaTailorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceLocations: (
  config: MediaTailorPaginationConfiguration,
  input: ListSourceLocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceLocationsCommandOutput, NonNullable<ListSourceLocationsCommandOutput["Items"]>[number]> = createPaginator<
  MediaTailorPaginationConfiguration,
  ListSourceLocationsCommandInput,
  ListSourceLocationsCommandOutput,
  NonNullable<ListSourceLocationsCommandOutput["Items"]>[number]
>(MediaTailorClient, ListSourceLocationsCommand, "NextToken", "NextToken", "MaxResults", "Items");
