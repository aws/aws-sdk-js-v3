// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentProfilesCommand,
  ListEnvironmentProfilesCommandInput,
  ListEnvironmentProfilesCommandOutput,
} from "../commands/ListEnvironmentProfilesCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentProfiles: (
  config: DataZonePaginationConfiguration,
  input: ListEnvironmentProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentProfilesCommandOutput, NonNullable<ListEnvironmentProfilesCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListEnvironmentProfilesCommandInput,
  ListEnvironmentProfilesCommandOutput,
  NonNullable<ListEnvironmentProfilesCommandOutput["items"]>[number]
>(DataZoneClient, ListEnvironmentProfilesCommand, "nextToken", "nextToken", "maxResults", "items");
