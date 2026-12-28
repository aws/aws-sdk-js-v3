// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVerifiedDestinationNumbersCommand,
  DescribeVerifiedDestinationNumbersCommandInput,
  DescribeVerifiedDestinationNumbersCommandOutput,
} from "../commands/DescribeVerifiedDestinationNumbersCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVerifiedDestinationNumbers: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeVerifiedDestinationNumbersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVerifiedDestinationNumbersCommandOutput, NonNullable<DescribeVerifiedDestinationNumbersCommandOutput["VerifiedDestinationNumbers"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeVerifiedDestinationNumbersCommandInput,
  DescribeVerifiedDestinationNumbersCommandOutput,
  NonNullable<DescribeVerifiedDestinationNumbersCommandOutput["VerifiedDestinationNumbers"]>[number]
>(PinpointSMSVoiceV2Client, DescribeVerifiedDestinationNumbersCommand, "NextToken", "NextToken", "MaxResults", "VerifiedDestinationNumbers");
