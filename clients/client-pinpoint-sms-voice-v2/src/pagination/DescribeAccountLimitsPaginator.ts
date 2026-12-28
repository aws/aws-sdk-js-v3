// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAccountLimitsCommand,
  DescribeAccountLimitsCommandInput,
  DescribeAccountLimitsCommandOutput,
} from "../commands/DescribeAccountLimitsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAccountLimits: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeAccountLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAccountLimitsCommandOutput, NonNullable<DescribeAccountLimitsCommandOutput["AccountLimits"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeAccountLimitsCommandInput,
  DescribeAccountLimitsCommandOutput,
  NonNullable<DescribeAccountLimitsCommandOutput["AccountLimits"]>[number]
>(PinpointSMSVoiceV2Client, DescribeAccountLimitsCommand, "NextToken", "NextToken", "MaxResults", "AccountLimits");
