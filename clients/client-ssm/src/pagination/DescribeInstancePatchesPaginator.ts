// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstancePatchesCommand,
  DescribeInstancePatchesCommandInput,
  DescribeInstancePatchesCommandOutput,
} from "../commands/DescribeInstancePatchesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstancePatches: (
  config: SSMPaginationConfiguration,
  input: DescribeInstancePatchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstancePatchesCommandOutput, NonNullable<DescribeInstancePatchesCommandOutput["Patches"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeInstancePatchesCommandInput,
  DescribeInstancePatchesCommandOutput,
  NonNullable<DescribeInstancePatchesCommandOutput["Patches"]>[number]
>(SSMClient, DescribeInstancePatchesCommand, "NextToken", "NextToken", "MaxResults", "Patches");
