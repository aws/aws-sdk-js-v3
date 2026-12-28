// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstancePropertiesCommand,
  DescribeInstancePropertiesCommandInput,
  DescribeInstancePropertiesCommandOutput,
} from "../commands/DescribeInstancePropertiesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceProperties: (
  config: SSMPaginationConfiguration,
  input: DescribeInstancePropertiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstancePropertiesCommandOutput, NonNullable<DescribeInstancePropertiesCommandOutput["InstanceProperties"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeInstancePropertiesCommandInput,
  DescribeInstancePropertiesCommandOutput,
  NonNullable<DescribeInstancePropertiesCommandOutput["InstanceProperties"]>[number]
>(SSMClient, DescribeInstancePropertiesCommand, "NextToken", "NextToken", "MaxResults", "InstanceProperties");
