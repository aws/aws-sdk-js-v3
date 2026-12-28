// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrafficMirrorFiltersCommand,
  DescribeTrafficMirrorFiltersCommandInput,
  DescribeTrafficMirrorFiltersCommandOutput,
} from "../commands/DescribeTrafficMirrorFiltersCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrafficMirrorFilters: (
  config: EC2PaginationConfiguration,
  input: DescribeTrafficMirrorFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrafficMirrorFiltersCommandOutput, NonNullable<DescribeTrafficMirrorFiltersCommandOutput["TrafficMirrorFilters"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTrafficMirrorFiltersCommandInput,
  DescribeTrafficMirrorFiltersCommandOutput,
  NonNullable<DescribeTrafficMirrorFiltersCommandOutput["TrafficMirrorFilters"]>[number]
>(EC2Client, DescribeTrafficMirrorFiltersCommand, "NextToken", "NextToken", "MaxResults", "TrafficMirrorFilters");
