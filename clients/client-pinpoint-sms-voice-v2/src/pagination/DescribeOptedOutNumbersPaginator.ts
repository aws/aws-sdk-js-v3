// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOptedOutNumbersCommand,
  DescribeOptedOutNumbersCommandInput,
  DescribeOptedOutNumbersCommandOutput,
} from "../commands/DescribeOptedOutNumbersCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOptedOutNumbers: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeOptedOutNumbersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOptedOutNumbersCommandOutput, NonNullable<DescribeOptedOutNumbersCommandOutput["OptedOutNumbers"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeOptedOutNumbersCommandInput,
  DescribeOptedOutNumbersCommandOutput,
  NonNullable<DescribeOptedOutNumbersCommandOutput["OptedOutNumbers"]>[number]
>(PinpointSMSVoiceV2Client, DescribeOptedOutNumbersCommand, "NextToken", "NextToken", "MaxResults", "OptedOutNumbers");
