// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeConfigurationSetsCommand,
  DescribeConfigurationSetsCommandInput,
  DescribeConfigurationSetsCommandOutput,
} from "../commands/DescribeConfigurationSetsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConfigurationSets: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeConfigurationSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConfigurationSetsCommandOutput, NonNullable<DescribeConfigurationSetsCommandOutput["ConfigurationSets"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeConfigurationSetsCommandInput,
  DescribeConfigurationSetsCommandOutput,
  NonNullable<DescribeConfigurationSetsCommandOutput["ConfigurationSets"]>[number]
>(PinpointSMSVoiceV2Client, DescribeConfigurationSetsCommand, "NextToken", "NextToken", "MaxResults", "ConfigurationSets");
