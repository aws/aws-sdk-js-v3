// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegistrationFieldValuesCommand,
  DescribeRegistrationFieldValuesCommandInput,
  DescribeRegistrationFieldValuesCommandOutput,
} from "../commands/DescribeRegistrationFieldValuesCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegistrationFieldValues: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeRegistrationFieldValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegistrationFieldValuesCommandOutput, NonNullable<DescribeRegistrationFieldValuesCommandOutput["RegistrationFieldValues"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeRegistrationFieldValuesCommandInput,
  DescribeRegistrationFieldValuesCommandOutput,
  NonNullable<DescribeRegistrationFieldValuesCommandOutput["RegistrationFieldValues"]>[number]
>(PinpointSMSVoiceV2Client, DescribeRegistrationFieldValuesCommand, "NextToken", "NextToken", "MaxResults", "RegistrationFieldValues");
