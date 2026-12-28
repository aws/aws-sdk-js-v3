// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFleetUtilizationCommand,
  DescribeFleetUtilizationCommandInput,
  DescribeFleetUtilizationCommandOutput,
} from "../commands/DescribeFleetUtilizationCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFleetUtilization: (
  config: GameLiftPaginationConfiguration,
  input: DescribeFleetUtilizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFleetUtilizationCommandOutput, NonNullable<DescribeFleetUtilizationCommandOutput["FleetUtilization"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeFleetUtilizationCommandInput,
  DescribeFleetUtilizationCommandOutput,
  NonNullable<DescribeFleetUtilizationCommandOutput["FleetUtilization"]>[number]
>(GameLiftClient, DescribeFleetUtilizationCommand, "NextToken", "NextToken", "Limit", "FleetUtilization");
