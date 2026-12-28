// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribePoliciesCommand,
  DescribePoliciesCommandInput,
  DescribePoliciesCommandOutput,
} from "../commands/DescribePoliciesCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePolicies: (
  config: AutoScalingPaginationConfiguration,
  input: DescribePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePoliciesCommandOutput, NonNullable<DescribePoliciesCommandOutput["ScalingPolicies"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribePoliciesCommandInput,
  DescribePoliciesCommandOutput,
  NonNullable<DescribePoliciesCommandOutput["ScalingPolicies"]>[number]
>(AutoScalingClient, DescribePoliciesCommand, "NextToken", "NextToken", "MaxRecords", "ScalingPolicies");
