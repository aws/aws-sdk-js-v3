// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrafficMirrorSessionsCommand,
  DescribeTrafficMirrorSessionsCommandInput,
  DescribeTrafficMirrorSessionsCommandOutput,
} from "../commands/DescribeTrafficMirrorSessionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrafficMirrorSessions: (
  config: EC2PaginationConfiguration,
  input: DescribeTrafficMirrorSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrafficMirrorSessionsCommandOutput, NonNullable<DescribeTrafficMirrorSessionsCommandOutput["TrafficMirrorSessions"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTrafficMirrorSessionsCommandInput,
  DescribeTrafficMirrorSessionsCommandOutput,
  NonNullable<DescribeTrafficMirrorSessionsCommandOutput["TrafficMirrorSessions"]>[number]
>(EC2Client, DescribeTrafficMirrorSessionsCommand, "NextToken", "NextToken", "MaxResults", "TrafficMirrorSessions");
