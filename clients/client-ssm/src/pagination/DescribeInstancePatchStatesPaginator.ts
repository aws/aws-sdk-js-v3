// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstancePatchStatesCommand,
  DescribeInstancePatchStatesCommandInput,
  DescribeInstancePatchStatesCommandOutput,
} from "../commands/DescribeInstancePatchStatesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstancePatchStates: (
  config: SSMPaginationConfiguration,
  input: DescribeInstancePatchStatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstancePatchStatesCommandOutput, NonNullable<DescribeInstancePatchStatesCommandOutput["InstancePatchStates"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeInstancePatchStatesCommandInput,
  DescribeInstancePatchStatesCommandOutput,
  NonNullable<DescribeInstancePatchStatesCommandOutput["InstancePatchStates"]>[number]
>(SSMClient, DescribeInstancePatchStatesCommand, "NextToken", "NextToken", "MaxResults", "InstancePatchStates");
