// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeActionTargetsCommand,
  DescribeActionTargetsCommandInput,
  DescribeActionTargetsCommandOutput,
} from "../commands/DescribeActionTargetsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeActionTargets: (
  config: SecurityHubPaginationConfiguration,
  input: DescribeActionTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeActionTargetsCommandOutput, NonNullable<DescribeActionTargetsCommandOutput["ActionTargets"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  DescribeActionTargetsCommandInput,
  DescribeActionTargetsCommandOutput,
  NonNullable<DescribeActionTargetsCommandOutput["ActionTargets"]>[number]
>(SecurityHubClient, DescribeActionTargetsCommand, "NextToken", "NextToken", "MaxResults", "ActionTargets");
