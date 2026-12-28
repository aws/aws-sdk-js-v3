// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGeofenceCollectionsCommand,
  ListGeofenceCollectionsCommandInput,
  ListGeofenceCollectionsCommandOutput,
} from "../commands/ListGeofenceCollectionsCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGeofenceCollections: (
  config: LocationPaginationConfiguration,
  input: ListGeofenceCollectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGeofenceCollectionsCommandOutput, NonNullable<ListGeofenceCollectionsCommandOutput["Entries"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListGeofenceCollectionsCommandInput,
  ListGeofenceCollectionsCommandOutput,
  NonNullable<ListGeofenceCollectionsCommandOutput["Entries"]>[number]
>(LocationClient, ListGeofenceCollectionsCommand, "NextToken", "NextToken", "MaxResults", "Entries");
