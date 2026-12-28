// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSpotPlacementScoresCommand,
  GetSpotPlacementScoresCommandInput,
  GetSpotPlacementScoresCommandOutput,
} from "../commands/GetSpotPlacementScoresCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSpotPlacementScores: (
  config: EC2PaginationConfiguration,
  input: GetSpotPlacementScoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSpotPlacementScoresCommandOutput, NonNullable<GetSpotPlacementScoresCommandOutput["SpotPlacementScores"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetSpotPlacementScoresCommandInput,
  GetSpotPlacementScoresCommandOutput,
  NonNullable<GetSpotPlacementScoresCommandOutput["SpotPlacementScores"]>[number]
>(EC2Client, GetSpotPlacementScoresCommand, "NextToken", "NextToken", "MaxResults", "SpotPlacementScores");
