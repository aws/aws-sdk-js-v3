// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRcsAgentsCommand,
  DescribeRcsAgentsCommandInput,
  DescribeRcsAgentsCommandOutput,
} from "../commands/DescribeRcsAgentsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRcsAgents: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeRcsAgentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRcsAgentsCommandOutput, NonNullable<DescribeRcsAgentsCommandOutput["RcsAgents"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeRcsAgentsCommandInput,
  DescribeRcsAgentsCommandOutput,
  NonNullable<DescribeRcsAgentsCommandOutput["RcsAgents"]>[number]
>(PinpointSMSVoiceV2Client, DescribeRcsAgentsCommand, "NextToken", "NextToken", "MaxResults", "RcsAgents");
