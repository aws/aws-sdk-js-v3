// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegistrationFieldDefinitionsCommand,
  DescribeRegistrationFieldDefinitionsCommandInput,
  DescribeRegistrationFieldDefinitionsCommandOutput,
} from "../commands/DescribeRegistrationFieldDefinitionsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegistrationFieldDefinitions: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeRegistrationFieldDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegistrationFieldDefinitionsCommandOutput, NonNullable<DescribeRegistrationFieldDefinitionsCommandOutput["RegistrationFieldDefinitions"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeRegistrationFieldDefinitionsCommandInput,
  DescribeRegistrationFieldDefinitionsCommandOutput,
  NonNullable<DescribeRegistrationFieldDefinitionsCommandOutput["RegistrationFieldDefinitions"]>[number]
>(PinpointSMSVoiceV2Client, DescribeRegistrationFieldDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "RegistrationFieldDefinitions");
