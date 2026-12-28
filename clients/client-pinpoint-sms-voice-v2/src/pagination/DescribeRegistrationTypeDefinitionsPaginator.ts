// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegistrationTypeDefinitionsCommand,
  DescribeRegistrationTypeDefinitionsCommandInput,
  DescribeRegistrationTypeDefinitionsCommandOutput,
} from "../commands/DescribeRegistrationTypeDefinitionsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegistrationTypeDefinitions: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeRegistrationTypeDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegistrationTypeDefinitionsCommandOutput, NonNullable<DescribeRegistrationTypeDefinitionsCommandOutput["RegistrationTypeDefinitions"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeRegistrationTypeDefinitionsCommandInput,
  DescribeRegistrationTypeDefinitionsCommandOutput,
  NonNullable<DescribeRegistrationTypeDefinitionsCommandOutput["RegistrationTypeDefinitions"]>[number]
>(PinpointSMSVoiceV2Client, DescribeRegistrationTypeDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "RegistrationTypeDefinitions");
