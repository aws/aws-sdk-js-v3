// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGameSessionQueuesCommand,
  DescribeGameSessionQueuesCommandInput,
  DescribeGameSessionQueuesCommandOutput,
} from "../commands/DescribeGameSessionQueuesCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGameSessionQueues: (
  config: GameLiftPaginationConfiguration,
  input: DescribeGameSessionQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGameSessionQueuesCommandOutput, NonNullable<DescribeGameSessionQueuesCommandOutput["GameSessionQueues"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeGameSessionQueuesCommandInput,
  DescribeGameSessionQueuesCommandOutput,
  NonNullable<DescribeGameSessionQueuesCommandOutput["GameSessionQueues"]>[number]
>(GameLiftClient, DescribeGameSessionQueuesCommand, "NextToken", "NextToken", "Limit", "GameSessionQueues");
