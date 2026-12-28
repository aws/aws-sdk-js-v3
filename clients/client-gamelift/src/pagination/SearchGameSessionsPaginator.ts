// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchGameSessionsCommand,
  SearchGameSessionsCommandInput,
  SearchGameSessionsCommandOutput,
} from "../commands/SearchGameSessionsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchGameSessions: (
  config: GameLiftPaginationConfiguration,
  input: SearchGameSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchGameSessionsCommandOutput, NonNullable<SearchGameSessionsCommandOutput["GameSessions"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  SearchGameSessionsCommandInput,
  SearchGameSessionsCommandOutput,
  NonNullable<SearchGameSessionsCommandOutput["GameSessions"]>[number]
>(GameLiftClient, SearchGameSessionsCommand, "NextToken", "NextToken", "Limit", "GameSessions");
