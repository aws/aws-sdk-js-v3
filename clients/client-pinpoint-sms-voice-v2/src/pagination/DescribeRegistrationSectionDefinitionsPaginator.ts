// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegistrationSectionDefinitionsCommand,
  DescribeRegistrationSectionDefinitionsCommandInput,
  DescribeRegistrationSectionDefinitionsCommandOutput,
} from "../commands/DescribeRegistrationSectionDefinitionsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegistrationSectionDefinitions: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeRegistrationSectionDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegistrationSectionDefinitionsCommandOutput, NonNullable<DescribeRegistrationSectionDefinitionsCommandOutput["RegistrationSectionDefinitions"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeRegistrationSectionDefinitionsCommandInput,
  DescribeRegistrationSectionDefinitionsCommandOutput,
  NonNullable<DescribeRegistrationSectionDefinitionsCommandOutput["RegistrationSectionDefinitions"]>[number]
>(PinpointSMSVoiceV2Client, DescribeRegistrationSectionDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "RegistrationSectionDefinitions");
