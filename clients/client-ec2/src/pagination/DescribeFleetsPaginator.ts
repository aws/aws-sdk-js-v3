// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFleetsCommand,
  DescribeFleetsCommandInput,
  DescribeFleetsCommandOutput,
} from "../commands/DescribeFleetsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFleets: (
  config: EC2PaginationConfiguration,
  input: DescribeFleetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFleetsCommandOutput, NonNullable<DescribeFleetsCommandOutput["Fleets"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeFleetsCommandInput,
  DescribeFleetsCommandOutput,
  NonNullable<DescribeFleetsCommandOutput["Fleets"]>[number]
>(EC2Client, DescribeFleetsCommand, "NextToken", "NextToken", "MaxResults", "Fleets");
