// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegistrationsCommand,
  DescribeRegistrationsCommandInput,
  DescribeRegistrationsCommandOutput,
} from "../commands/DescribeRegistrationsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegistrations: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeRegistrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegistrationsCommandOutput, NonNullable<DescribeRegistrationsCommandOutput["Registrations"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeRegistrationsCommandInput,
  DescribeRegistrationsCommandOutput,
  NonNullable<DescribeRegistrationsCommandOutput["Registrations"]>[number]
>(PinpointSMSVoiceV2Client, DescribeRegistrationsCommand, "NextToken", "NextToken", "MaxResults", "Registrations");
