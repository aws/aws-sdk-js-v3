// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGeofencesCommand,
  ListGeofencesCommandInput,
  ListGeofencesCommandOutput,
} from "../commands/ListGeofencesCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGeofences: (
  config: LocationPaginationConfiguration,
  input: ListGeofencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGeofencesCommandOutput, NonNullable<ListGeofencesCommandOutput["Entries"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListGeofencesCommandInput,
  ListGeofencesCommandOutput,
  NonNullable<ListGeofencesCommandOutput["Entries"]>[number]
>(LocationClient, ListGeofencesCommand, "NextToken", "NextToken", "MaxResults", "Entries");
