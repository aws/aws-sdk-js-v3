// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegistrationVersionsCommand,
  DescribeRegistrationVersionsCommandInput,
  DescribeRegistrationVersionsCommandOutput,
} from "../commands/DescribeRegistrationVersionsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegistrationVersions: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeRegistrationVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegistrationVersionsCommandOutput, NonNullable<DescribeRegistrationVersionsCommandOutput["RegistrationVersions"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeRegistrationVersionsCommandInput,
  DescribeRegistrationVersionsCommandOutput,
  NonNullable<DescribeRegistrationVersionsCommandOutput["RegistrationVersions"]>[number]
>(PinpointSMSVoiceV2Client, DescribeRegistrationVersionsCommand, "NextToken", "NextToken", "MaxResults", "RegistrationVersions");
