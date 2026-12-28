// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGameServersCommand,
  ListGameServersCommandInput,
  ListGameServersCommandOutput,
} from "../commands/ListGameServersCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGameServers: (
  config: GameLiftPaginationConfiguration,
  input: ListGameServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGameServersCommandOutput, NonNullable<ListGameServersCommandOutput["GameServers"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListGameServersCommandInput,
  ListGameServersCommandOutput,
  NonNullable<ListGameServersCommandOutput["GameServers"]>[number]
>(GameLiftClient, ListGameServersCommand, "NextToken", "NextToken", "Limit", "GameServers");
