// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEffectivePatchesForPatchBaselineCommand,
  DescribeEffectivePatchesForPatchBaselineCommandInput,
  DescribeEffectivePatchesForPatchBaselineCommandOutput,
} from "../commands/DescribeEffectivePatchesForPatchBaselineCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEffectivePatchesForPatchBaseline: (
  config: SSMPaginationConfiguration,
  input: DescribeEffectivePatchesForPatchBaselineCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEffectivePatchesForPatchBaselineCommandOutput, NonNullable<DescribeEffectivePatchesForPatchBaselineCommandOutput["EffectivePatches"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeEffectivePatchesForPatchBaselineCommandInput,
  DescribeEffectivePatchesForPatchBaselineCommandOutput,
  NonNullable<DescribeEffectivePatchesForPatchBaselineCommandOutput["EffectivePatches"]>[number]
>(SSMClient, DescribeEffectivePatchesForPatchBaselineCommand, "NextToken", "NextToken", "MaxResults", "EffectivePatches");
