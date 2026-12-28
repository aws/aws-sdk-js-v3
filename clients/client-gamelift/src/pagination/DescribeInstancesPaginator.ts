// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstancesCommand,
  DescribeInstancesCommandInput,
  DescribeInstancesCommandOutput,
} from "../commands/DescribeInstancesCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstances: (
  config: GameLiftPaginationConfiguration,
  input: DescribeInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstancesCommandOutput, NonNullable<DescribeInstancesCommandOutput["Instances"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeInstancesCommandInput,
  DescribeInstancesCommandOutput,
  NonNullable<DescribeInstancesCommandOutput["Instances"]>[number]
>(GameLiftClient, DescribeInstancesCommand, "NextToken", "NextToken", "Limit", "Instances");
