// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMatchmakingConfigurationsCommand,
  DescribeMatchmakingConfigurationsCommandInput,
  DescribeMatchmakingConfigurationsCommandOutput,
} from "../commands/DescribeMatchmakingConfigurationsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMatchmakingConfigurations: (
  config: GameLiftPaginationConfiguration,
  input: DescribeMatchmakingConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMatchmakingConfigurationsCommandOutput, NonNullable<DescribeMatchmakingConfigurationsCommandOutput["Configurations"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeMatchmakingConfigurationsCommandInput,
  DescribeMatchmakingConfigurationsCommandOutput,
  NonNullable<DescribeMatchmakingConfigurationsCommandOutput["Configurations"]>[number]
>(GameLiftClient, DescribeMatchmakingConfigurationsCommand, "NextToken", "NextToken", "Limit", "Configurations");
