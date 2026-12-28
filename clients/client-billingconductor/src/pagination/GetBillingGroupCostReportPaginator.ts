// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  GetBillingGroupCostReportCommand,
  GetBillingGroupCostReportCommandInput,
  GetBillingGroupCostReportCommandOutput,
} from "../commands/GetBillingGroupCostReportCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetBillingGroupCostReport: (
  config: BillingconductorPaginationConfiguration,
  input: GetBillingGroupCostReportCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetBillingGroupCostReportCommandOutput, NonNullable<GetBillingGroupCostReportCommandOutput["BillingGroupCostReportResults"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  GetBillingGroupCostReportCommandInput,
  GetBillingGroupCostReportCommandOutput,
  NonNullable<GetBillingGroupCostReportCommandOutput["BillingGroupCostReportResults"]>[number]
>(BillingconductorClient, GetBillingGroupCostReportCommand, "NextToken", "NextToken", "MaxResults", "BillingGroupCostReportResults");
