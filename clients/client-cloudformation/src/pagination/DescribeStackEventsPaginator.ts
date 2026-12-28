// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  DescribeStackEventsCommand,
  DescribeStackEventsCommandInput,
  DescribeStackEventsCommandOutput,
} from "../commands/DescribeStackEventsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeStackEvents: (
  config: CloudFormationPaginationConfiguration,
  input: DescribeStackEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeStackEventsCommandOutput, NonNullable<DescribeStackEventsCommandOutput["StackEvents"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  DescribeStackEventsCommandInput,
  DescribeStackEventsCommandOutput,
  NonNullable<DescribeStackEventsCommandOutput["StackEvents"]>[number]
>(CloudFormationClient, DescribeStackEventsCommand, "NextToken", "NextToken", "", "StackEvents");
