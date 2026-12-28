// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstancePatchStatesForPatchGroupCommand,
  DescribeInstancePatchStatesForPatchGroupCommandInput,
  DescribeInstancePatchStatesForPatchGroupCommandOutput,
} from "../commands/DescribeInstancePatchStatesForPatchGroupCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstancePatchStatesForPatchGroup: (
  config: SSMPaginationConfiguration,
  input: DescribeInstancePatchStatesForPatchGroupCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstancePatchStatesForPatchGroupCommandOutput, NonNullable<DescribeInstancePatchStatesForPatchGroupCommandOutput["InstancePatchStates"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeInstancePatchStatesForPatchGroupCommandInput,
  DescribeInstancePatchStatesForPatchGroupCommandOutput,
  NonNullable<DescribeInstancePatchStatesForPatchGroupCommandOutput["InstancePatchStates"]>[number]
>(SSMClient, DescribeInstancePatchStatesForPatchGroupCommand, "NextToken", "NextToken", "MaxResults", "InstancePatchStates");
