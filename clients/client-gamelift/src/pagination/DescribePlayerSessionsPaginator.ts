// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePlayerSessionsCommand,
  DescribePlayerSessionsCommandInput,
  DescribePlayerSessionsCommandOutput,
} from "../commands/DescribePlayerSessionsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePlayerSessions: (
  config: GameLiftPaginationConfiguration,
  input: DescribePlayerSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePlayerSessionsCommandOutput, NonNullable<DescribePlayerSessionsCommandOutput["PlayerSessions"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribePlayerSessionsCommandInput,
  DescribePlayerSessionsCommandOutput,
  NonNullable<DescribePlayerSessionsCommandOutput["PlayerSessions"]>[number]
>(GameLiftClient, DescribePlayerSessionsCommand, "NextToken", "NextToken", "Limit", "PlayerSessions");
