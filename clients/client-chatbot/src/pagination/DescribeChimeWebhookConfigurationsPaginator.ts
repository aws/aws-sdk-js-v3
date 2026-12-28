// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  DescribeChimeWebhookConfigurationsCommand,
  DescribeChimeWebhookConfigurationsCommandInput,
  DescribeChimeWebhookConfigurationsCommandOutput,
} from "../commands/DescribeChimeWebhookConfigurationsCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeChimeWebhookConfigurations: (
  config: ChatbotPaginationConfiguration,
  input: DescribeChimeWebhookConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeChimeWebhookConfigurationsCommandOutput, NonNullable<DescribeChimeWebhookConfigurationsCommandOutput["WebhookConfigurations"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  DescribeChimeWebhookConfigurationsCommandInput,
  DescribeChimeWebhookConfigurationsCommandOutput,
  NonNullable<DescribeChimeWebhookConfigurationsCommandOutput["WebhookConfigurations"]>[number]
>(ChatbotClient, DescribeChimeWebhookConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "WebhookConfigurations");
