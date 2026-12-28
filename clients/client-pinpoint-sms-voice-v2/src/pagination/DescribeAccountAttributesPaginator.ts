// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAccountAttributesCommand,
  DescribeAccountAttributesCommandInput,
  DescribeAccountAttributesCommandOutput,
} from "../commands/DescribeAccountAttributesCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAccountAttributes: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeAccountAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAccountAttributesCommandOutput, NonNullable<DescribeAccountAttributesCommandOutput["AccountAttributes"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeAccountAttributesCommandInput,
  DescribeAccountAttributesCommandOutput,
  NonNullable<DescribeAccountAttributesCommandOutput["AccountAttributes"]>[number]
>(PinpointSMSVoiceV2Client, DescribeAccountAttributesCommand, "NextToken", "NextToken", "MaxResults", "AccountAttributes");
