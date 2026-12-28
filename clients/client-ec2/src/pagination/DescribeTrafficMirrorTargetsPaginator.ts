// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrafficMirrorTargetsCommand,
  DescribeTrafficMirrorTargetsCommandInput,
  DescribeTrafficMirrorTargetsCommandOutput,
} from "../commands/DescribeTrafficMirrorTargetsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrafficMirrorTargets: (
  config: EC2PaginationConfiguration,
  input: DescribeTrafficMirrorTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrafficMirrorTargetsCommandOutput, NonNullable<DescribeTrafficMirrorTargetsCommandOutput["TrafficMirrorTargets"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTrafficMirrorTargetsCommandInput,
  DescribeTrafficMirrorTargetsCommandOutput,
  NonNullable<DescribeTrafficMirrorTargetsCommandOutput["TrafficMirrorTargets"]>[number]
>(EC2Client, DescribeTrafficMirrorTargetsCommand, "NextToken", "NextToken", "MaxResults", "TrafficMirrorTargets");
