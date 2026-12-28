// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeKeywordsCommand,
  DescribeKeywordsCommandInput,
  DescribeKeywordsCommandOutput,
} from "../commands/DescribeKeywordsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeKeywords: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeKeywordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeKeywordsCommandOutput, NonNullable<DescribeKeywordsCommandOutput["Keywords"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeKeywordsCommandInput,
  DescribeKeywordsCommandOutput,
  NonNullable<DescribeKeywordsCommandOutput["Keywords"]>[number]
>(PinpointSMSVoiceV2Client, DescribeKeywordsCommand, "NextToken", "NextToken", "MaxResults", "Keywords");
