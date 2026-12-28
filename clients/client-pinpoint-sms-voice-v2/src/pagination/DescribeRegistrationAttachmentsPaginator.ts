// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegistrationAttachmentsCommand,
  DescribeRegistrationAttachmentsCommandInput,
  DescribeRegistrationAttachmentsCommandOutput,
} from "../commands/DescribeRegistrationAttachmentsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegistrationAttachments: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeRegistrationAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegistrationAttachmentsCommandOutput, NonNullable<DescribeRegistrationAttachmentsCommandOutput["RegistrationAttachments"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeRegistrationAttachmentsCommandInput,
  DescribeRegistrationAttachmentsCommandOutput,
  NonNullable<DescribeRegistrationAttachmentsCommandOutput["RegistrationAttachments"]>[number]
>(PinpointSMSVoiceV2Client, DescribeRegistrationAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "RegistrationAttachments");
