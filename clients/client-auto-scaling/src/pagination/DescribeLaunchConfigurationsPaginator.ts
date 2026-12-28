// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribeLaunchConfigurationsCommand,
  DescribeLaunchConfigurationsCommandInput,
  DescribeLaunchConfigurationsCommandOutput,
} from "../commands/DescribeLaunchConfigurationsCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLaunchConfigurations: (
  config: AutoScalingPaginationConfiguration,
  input: DescribeLaunchConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLaunchConfigurationsCommandOutput, NonNullable<DescribeLaunchConfigurationsCommandOutput["LaunchConfigurations"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribeLaunchConfigurationsCommandInput,
  DescribeLaunchConfigurationsCommandOutput,
  NonNullable<DescribeLaunchConfigurationsCommandOutput["LaunchConfigurations"]>[number]
>(AutoScalingClient, DescribeLaunchConfigurationsCommand, "NextToken", "NextToken", "MaxRecords", "LaunchConfigurations");
