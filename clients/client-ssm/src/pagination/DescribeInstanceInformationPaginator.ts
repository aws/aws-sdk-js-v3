// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceInformationCommand,
  DescribeInstanceInformationCommandInput,
  DescribeInstanceInformationCommandOutput,
} from "../commands/DescribeInstanceInformationCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceInformation: (
  config: SSMPaginationConfiguration,
  input: DescribeInstanceInformationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceInformationCommandOutput, NonNullable<DescribeInstanceInformationCommandOutput["InstanceInformationList"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeInstanceInformationCommandInput,
  DescribeInstanceInformationCommandOutput,
  NonNullable<DescribeInstanceInformationCommandOutput["InstanceInformationList"]>[number]
>(SSMClient, DescribeInstanceInformationCommand, "NextToken", "NextToken", "MaxResults", "InstanceInformationList");
