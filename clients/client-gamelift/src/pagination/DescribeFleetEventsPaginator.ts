// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFleetEventsCommand,
  DescribeFleetEventsCommandInput,
  DescribeFleetEventsCommandOutput,
} from "../commands/DescribeFleetEventsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFleetEvents: (
  config: GameLiftPaginationConfiguration,
  input: DescribeFleetEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFleetEventsCommandOutput, NonNullable<DescribeFleetEventsCommandOutput["Events"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeFleetEventsCommandInput,
  DescribeFleetEventsCommandOutput,
  NonNullable<DescribeFleetEventsCommandOutput["Events"]>[number]
>(GameLiftClient, DescribeFleetEventsCommand, "NextToken", "NextToken", "Limit", "Events");
