// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAvailablePatchesCommand,
  DescribeAvailablePatchesCommandInput,
  DescribeAvailablePatchesCommandOutput,
} from "../commands/DescribeAvailablePatchesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAvailablePatches: (
  config: SSMPaginationConfiguration,
  input: DescribeAvailablePatchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAvailablePatchesCommandOutput, NonNullable<DescribeAvailablePatchesCommandOutput["Patches"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeAvailablePatchesCommandInput,
  DescribeAvailablePatchesCommandOutput,
  NonNullable<DescribeAvailablePatchesCommandOutput["Patches"]>[number]
>(SSMClient, DescribeAvailablePatchesCommand, "NextToken", "NextToken", "MaxResults", "Patches");
