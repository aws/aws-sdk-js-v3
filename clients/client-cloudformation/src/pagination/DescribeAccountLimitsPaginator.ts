// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  DescribeAccountLimitsCommand,
  DescribeAccountLimitsCommandInput,
  DescribeAccountLimitsCommandOutput,
} from "../commands/DescribeAccountLimitsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAccountLimits: (
  config: CloudFormationPaginationConfiguration,
  input: DescribeAccountLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAccountLimitsCommandOutput, NonNullable<DescribeAccountLimitsCommandOutput["AccountLimits"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  DescribeAccountLimitsCommandInput,
  DescribeAccountLimitsCommandOutput,
  NonNullable<DescribeAccountLimitsCommandOutput["AccountLimits"]>[number]
>(CloudFormationClient, DescribeAccountLimitsCommand, "NextToken", "NextToken", "", "AccountLimits");
