// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentProfilesCommand,
  ListAgentProfilesCommandInput,
  ListAgentProfilesCommandOutput,
} from "../commands/ListAgentProfilesCommand";
import { WellArchitectedClient } from "../WellArchitectedClient";
import type { WellArchitectedPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentProfiles: (
  config: WellArchitectedPaginationConfiguration,
  input: ListAgentProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentProfilesCommandOutput, NonNullable<ListAgentProfilesCommandOutput["items"]>[number]> = createPaginator<
  WellArchitectedPaginationConfiguration,
  ListAgentProfilesCommandInput,
  ListAgentProfilesCommandOutput,
  NonNullable<ListAgentProfilesCommandOutput["items"]>[number]
>(WellArchitectedClient, ListAgentProfilesCommand, "nextToken", "nextToken", "maxResults", "items");
