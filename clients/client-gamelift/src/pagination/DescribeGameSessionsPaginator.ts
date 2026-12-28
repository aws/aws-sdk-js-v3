// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGameSessionsCommand,
  DescribeGameSessionsCommandInput,
  DescribeGameSessionsCommandOutput,
} from "../commands/DescribeGameSessionsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGameSessions: (
  config: GameLiftPaginationConfiguration,
  input: DescribeGameSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGameSessionsCommandOutput, NonNullable<DescribeGameSessionsCommandOutput["GameSessions"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeGameSessionsCommandInput,
  DescribeGameSessionsCommandOutput,
  NonNullable<DescribeGameSessionsCommandOutput["GameSessions"]>[number]
>(GameLiftClient, DescribeGameSessionsCommand, "NextToken", "NextToken", "Limit", "GameSessions");
