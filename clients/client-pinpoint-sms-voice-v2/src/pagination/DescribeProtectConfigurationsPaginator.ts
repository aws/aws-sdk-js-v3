// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeProtectConfigurationsCommand,
  DescribeProtectConfigurationsCommandInput,
  DescribeProtectConfigurationsCommandOutput,
} from "../commands/DescribeProtectConfigurationsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeProtectConfigurations: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeProtectConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeProtectConfigurationsCommandOutput, NonNullable<DescribeProtectConfigurationsCommandOutput["ProtectConfigurations"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeProtectConfigurationsCommandInput,
  DescribeProtectConfigurationsCommandOutput,
  NonNullable<DescribeProtectConfigurationsCommandOutput["ProtectConfigurations"]>[number]
>(PinpointSMSVoiceV2Client, DescribeProtectConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "ProtectConfigurations");
