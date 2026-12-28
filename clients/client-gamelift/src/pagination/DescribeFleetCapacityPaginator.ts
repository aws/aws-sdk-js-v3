// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFleetCapacityCommand,
  DescribeFleetCapacityCommandInput,
  DescribeFleetCapacityCommandOutput,
} from "../commands/DescribeFleetCapacityCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFleetCapacity: (
  config: GameLiftPaginationConfiguration,
  input: DescribeFleetCapacityCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFleetCapacityCommandOutput, NonNullable<DescribeFleetCapacityCommandOutput["FleetCapacity"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeFleetCapacityCommandInput,
  DescribeFleetCapacityCommandOutput,
  NonNullable<DescribeFleetCapacityCommandOutput["FleetCapacity"]>[number]
>(GameLiftClient, DescribeFleetCapacityCommand, "NextToken", "NextToken", "Limit", "FleetCapacity");
