// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProjectProfilesCommand,
  ListProjectProfilesCommandInput,
  ListProjectProfilesCommandOutput,
} from "../commands/ListProjectProfilesCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjectProfiles: (
  config: DataZonePaginationConfiguration,
  input: ListProjectProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectProfilesCommandOutput, NonNullable<ListProjectProfilesCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListProjectProfilesCommandInput,
  ListProjectProfilesCommandOutput,
  NonNullable<ListProjectProfilesCommandOutput["items"]>[number]
>(DataZoneClient, ListProjectProfilesCommand, "nextToken", "nextToken", "maxResults", "items");
