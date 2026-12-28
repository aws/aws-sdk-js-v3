// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNotifyTemplatesCommand,
  DescribeNotifyTemplatesCommandInput,
  DescribeNotifyTemplatesCommandOutput,
} from "../commands/DescribeNotifyTemplatesCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNotifyTemplates: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeNotifyTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNotifyTemplatesCommandOutput, NonNullable<DescribeNotifyTemplatesCommandOutput["NotifyTemplates"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeNotifyTemplatesCommandInput,
  DescribeNotifyTemplatesCommandOutput,
  NonNullable<DescribeNotifyTemplatesCommandOutput["NotifyTemplates"]>[number]
>(PinpointSMSVoiceV2Client, DescribeNotifyTemplatesCommand, "NextToken", "NextToken", "MaxResults", "NotifyTemplates");
