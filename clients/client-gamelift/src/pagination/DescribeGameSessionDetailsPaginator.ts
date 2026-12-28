// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGameSessionDetailsCommand,
  DescribeGameSessionDetailsCommandInput,
  DescribeGameSessionDetailsCommandOutput,
} from "../commands/DescribeGameSessionDetailsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGameSessionDetails: (
  config: GameLiftPaginationConfiguration,
  input: DescribeGameSessionDetailsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGameSessionDetailsCommandOutput, NonNullable<DescribeGameSessionDetailsCommandOutput["GameSessionDetails"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeGameSessionDetailsCommandInput,
  DescribeGameSessionDetailsCommandOutput,
  NonNullable<DescribeGameSessionDetailsCommandOutput["GameSessionDetails"]>[number]
>(GameLiftClient, DescribeGameSessionDetailsCommand, "NextToken", "NextToken", "Limit", "GameSessionDetails");
