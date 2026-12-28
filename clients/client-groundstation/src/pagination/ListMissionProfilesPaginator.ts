// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMissionProfilesCommand,
  ListMissionProfilesCommandInput,
  ListMissionProfilesCommandOutput,
} from "../commands/ListMissionProfilesCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMissionProfiles: (
  config: GroundStationPaginationConfiguration,
  input: ListMissionProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMissionProfilesCommandOutput, NonNullable<ListMissionProfilesCommandOutput["missionProfileList"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListMissionProfilesCommandInput,
  ListMissionProfilesCommandOutput,
  NonNullable<ListMissionProfilesCommandOutput["missionProfileList"]>[number]
>(GroundStationClient, ListMissionProfilesCommand, "nextToken", "nextToken", "maxResults", "missionProfileList");
