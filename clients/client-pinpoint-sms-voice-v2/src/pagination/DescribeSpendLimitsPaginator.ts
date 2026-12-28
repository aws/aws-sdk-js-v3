// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSpendLimitsCommand,
  DescribeSpendLimitsCommandInput,
  DescribeSpendLimitsCommandOutput,
} from "../commands/DescribeSpendLimitsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSpendLimits: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeSpendLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSpendLimitsCommandOutput, NonNullable<DescribeSpendLimitsCommandOutput["SpendLimits"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeSpendLimitsCommandInput,
  DescribeSpendLimitsCommandOutput,
  NonNullable<DescribeSpendLimitsCommandOutput["SpendLimits"]>[number]
>(PinpointSMSVoiceV2Client, DescribeSpendLimitsCommand, "NextToken", "NextToken", "MaxResults", "SpendLimits");
