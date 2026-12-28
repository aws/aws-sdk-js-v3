// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGameServerInstancesCommand,
  DescribeGameServerInstancesCommandInput,
  DescribeGameServerInstancesCommandOutput,
} from "../commands/DescribeGameServerInstancesCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGameServerInstances: (
  config: GameLiftPaginationConfiguration,
  input: DescribeGameServerInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGameServerInstancesCommandOutput, NonNullable<DescribeGameServerInstancesCommandOutput["GameServerInstances"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeGameServerInstancesCommandInput,
  DescribeGameServerInstancesCommandOutput,
  NonNullable<DescribeGameServerInstancesCommandOutput["GameServerInstances"]>[number]
>(GameLiftClient, DescribeGameServerInstancesCommand, "NextToken", "NextToken", "Limit", "GameServerInstances");
