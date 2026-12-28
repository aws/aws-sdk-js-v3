// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFleetAttributesCommand,
  DescribeFleetAttributesCommandInput,
  DescribeFleetAttributesCommandOutput,
} from "../commands/DescribeFleetAttributesCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFleetAttributes: (
  config: GameLiftPaginationConfiguration,
  input: DescribeFleetAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFleetAttributesCommandOutput, NonNullable<DescribeFleetAttributesCommandOutput["FleetAttributes"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeFleetAttributesCommandInput,
  DescribeFleetAttributesCommandOutput,
  NonNullable<DescribeFleetAttributesCommandOutput["FleetAttributes"]>[number]
>(GameLiftClient, DescribeFleetAttributesCommand, "NextToken", "NextToken", "Limit", "FleetAttributes");
