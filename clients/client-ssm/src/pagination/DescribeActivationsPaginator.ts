// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeActivationsCommand,
  DescribeActivationsCommandInput,
  DescribeActivationsCommandOutput,
} from "../commands/DescribeActivationsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeActivations: (
  config: SSMPaginationConfiguration,
  input: DescribeActivationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeActivationsCommandOutput, NonNullable<DescribeActivationsCommandOutput["ActivationList"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeActivationsCommandInput,
  DescribeActivationsCommandOutput,
  NonNullable<DescribeActivationsCommandOutput["ActivationList"]>[number]
>(SSMClient, DescribeActivationsCommand, "NextToken", "NextToken", "MaxResults", "ActivationList");
