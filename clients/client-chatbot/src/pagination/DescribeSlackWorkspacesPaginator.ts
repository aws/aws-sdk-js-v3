// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  DescribeSlackWorkspacesCommand,
  DescribeSlackWorkspacesCommandInput,
  DescribeSlackWorkspacesCommandOutput,
} from "../commands/DescribeSlackWorkspacesCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSlackWorkspaces: (
  config: ChatbotPaginationConfiguration,
  input: DescribeSlackWorkspacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSlackWorkspacesCommandOutput, NonNullable<DescribeSlackWorkspacesCommandOutput["SlackWorkspaces"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  DescribeSlackWorkspacesCommandInput,
  DescribeSlackWorkspacesCommandOutput,
  NonNullable<DescribeSlackWorkspacesCommandOutput["SlackWorkspaces"]>[number]
>(ChatbotClient, DescribeSlackWorkspacesCommand, "NextToken", "NextToken", "MaxResults", "SlackWorkspaces");
