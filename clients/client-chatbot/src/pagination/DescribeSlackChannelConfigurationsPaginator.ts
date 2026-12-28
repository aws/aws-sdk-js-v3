// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  DescribeSlackChannelConfigurationsCommand,
  DescribeSlackChannelConfigurationsCommandInput,
  DescribeSlackChannelConfigurationsCommandOutput,
} from "../commands/DescribeSlackChannelConfigurationsCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSlackChannelConfigurations: (
  config: ChatbotPaginationConfiguration,
  input: DescribeSlackChannelConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSlackChannelConfigurationsCommandOutput, NonNullable<DescribeSlackChannelConfigurationsCommandOutput["SlackChannelConfigurations"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  DescribeSlackChannelConfigurationsCommandInput,
  DescribeSlackChannelConfigurationsCommandOutput,
  NonNullable<DescribeSlackChannelConfigurationsCommandOutput["SlackChannelConfigurations"]>[number]
>(ChatbotClient, DescribeSlackChannelConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "SlackChannelConfigurations");
