// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNotifyConfigurationsCommand,
  DescribeNotifyConfigurationsCommandInput,
  DescribeNotifyConfigurationsCommandOutput,
} from "../commands/DescribeNotifyConfigurationsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNotifyConfigurations: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeNotifyConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNotifyConfigurationsCommandOutput, NonNullable<DescribeNotifyConfigurationsCommandOutput["NotifyConfigurations"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeNotifyConfigurationsCommandInput,
  DescribeNotifyConfigurationsCommandOutput,
  NonNullable<DescribeNotifyConfigurationsCommandOutput["NotifyConfigurations"]>[number]
>(PinpointSMSVoiceV2Client, DescribeNotifyConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "NotifyConfigurations");
