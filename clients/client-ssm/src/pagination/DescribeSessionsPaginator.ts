// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSessionsCommand,
  DescribeSessionsCommandInput,
  DescribeSessionsCommandOutput,
} from "../commands/DescribeSessionsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSessions: (
  config: SSMPaginationConfiguration,
  input: DescribeSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSessionsCommandOutput, NonNullable<DescribeSessionsCommandOutput["Sessions"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeSessionsCommandInput,
  DescribeSessionsCommandOutput,
  NonNullable<DescribeSessionsCommandOutput["Sessions"]>[number]
>(SSMClient, DescribeSessionsCommand, "NextToken", "NextToken", "MaxResults", "Sessions");
