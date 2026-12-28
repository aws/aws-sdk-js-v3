// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBRecommendationsCommand,
  DescribeDBRecommendationsCommandInput,
  DescribeDBRecommendationsCommandOutput,
} from "../commands/DescribeDBRecommendationsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBRecommendations: (
  config: RDSPaginationConfiguration,
  input: DescribeDBRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBRecommendationsCommandOutput, NonNullable<DescribeDBRecommendationsCommandOutput["DBRecommendations"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBRecommendationsCommandInput,
  DescribeDBRecommendationsCommandOutput,
  NonNullable<DescribeDBRecommendationsCommandOutput["DBRecommendations"]>[number]
>(RDSClient, DescribeDBRecommendationsCommand, "Marker", "Marker", "MaxRecords", "DBRecommendations");
