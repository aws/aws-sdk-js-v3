// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  DescribeSlackUserIdentitiesCommand,
  DescribeSlackUserIdentitiesCommandInput,
  DescribeSlackUserIdentitiesCommandOutput,
} from "../commands/DescribeSlackUserIdentitiesCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSlackUserIdentities: (
  config: ChatbotPaginationConfiguration,
  input: DescribeSlackUserIdentitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSlackUserIdentitiesCommandOutput, NonNullable<DescribeSlackUserIdentitiesCommandOutput["SlackUserIdentities"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  DescribeSlackUserIdentitiesCommandInput,
  DescribeSlackUserIdentitiesCommandOutput,
  NonNullable<DescribeSlackUserIdentitiesCommandOutput["SlackUserIdentities"]>[number]
>(ChatbotClient, DescribeSlackUserIdentitiesCommand, "NextToken", "NextToken", "MaxResults", "SlackUserIdentities");
