// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMatchmakingRuleSetsCommand,
  DescribeMatchmakingRuleSetsCommandInput,
  DescribeMatchmakingRuleSetsCommandOutput,
} from "../commands/DescribeMatchmakingRuleSetsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMatchmakingRuleSets: (
  config: GameLiftPaginationConfiguration,
  input: DescribeMatchmakingRuleSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMatchmakingRuleSetsCommandOutput, NonNullable<DescribeMatchmakingRuleSetsCommandOutput["RuleSets"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeMatchmakingRuleSetsCommandInput,
  DescribeMatchmakingRuleSetsCommandOutput,
  NonNullable<DescribeMatchmakingRuleSetsCommandOutput["RuleSets"]>[number]
>(GameLiftClient, DescribeMatchmakingRuleSetsCommand, "NextToken", "NextToken", "Limit", "RuleSets");
