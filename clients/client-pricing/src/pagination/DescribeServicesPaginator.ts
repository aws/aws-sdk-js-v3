// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeServicesCommand,
  DescribeServicesCommandInput,
  DescribeServicesCommandOutput,
} from "../commands/DescribeServicesCommand";
import { PricingClient } from "../PricingClient";
import type { PricingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeServices: (
  config: PricingPaginationConfiguration,
  input: DescribeServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeServicesCommandOutput, NonNullable<DescribeServicesCommandOutput["Services"]>[number]> = createPaginator<
  PricingPaginationConfiguration,
  DescribeServicesCommandInput,
  DescribeServicesCommandOutput,
  NonNullable<DescribeServicesCommandOutput["Services"]>[number]
>(PricingClient, DescribeServicesCommand, "NextToken", "NextToken", "MaxResults", "Services");
