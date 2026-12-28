// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePhoneNumbersCommand,
  DescribePhoneNumbersCommandInput,
  DescribePhoneNumbersCommandOutput,
} from "../commands/DescribePhoneNumbersCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePhoneNumbers: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribePhoneNumbersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePhoneNumbersCommandOutput, NonNullable<DescribePhoneNumbersCommandOutput["PhoneNumbers"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribePhoneNumbersCommandInput,
  DescribePhoneNumbersCommandOutput,
  NonNullable<DescribePhoneNumbersCommandOutput["PhoneNumbers"]>[number]
>(PinpointSMSVoiceV2Client, DescribePhoneNumbersCommand, "NextToken", "NextToken", "MaxResults", "PhoneNumbers");
