// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGameServerGroupsCommand,
  ListGameServerGroupsCommandInput,
  ListGameServerGroupsCommandOutput,
} from "../commands/ListGameServerGroupsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGameServerGroups: (
  config: GameLiftPaginationConfiguration,
  input: ListGameServerGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGameServerGroupsCommandOutput, NonNullable<ListGameServerGroupsCommandOutput["GameServerGroups"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListGameServerGroupsCommandInput,
  ListGameServerGroupsCommandOutput,
  NonNullable<ListGameServerGroupsCommandOutput["GameServerGroups"]>[number]
>(GameLiftClient, ListGameServerGroupsCommand, "NextToken", "NextToken", "Limit", "GameServerGroups");
