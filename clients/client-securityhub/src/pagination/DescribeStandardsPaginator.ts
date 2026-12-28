// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeStandardsCommand,
  DescribeStandardsCommandInput,
  DescribeStandardsCommandOutput,
} from "../commands/DescribeStandardsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeStandards: (
  config: SecurityHubPaginationConfiguration,
  input: DescribeStandardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeStandardsCommandOutput, NonNullable<DescribeStandardsCommandOutput["Standards"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  DescribeStandardsCommandInput,
  DescribeStandardsCommandOutput,
  NonNullable<DescribeStandardsCommandOutput["Standards"]>[number]
>(SecurityHubClient, DescribeStandardsCommand, "NextToken", "NextToken", "MaxResults", "Standards");
