// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListBrowsersCommand,
  ListBrowsersCommandInput,
  ListBrowsersCommandOutput,
} from "../commands/ListBrowsersCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBrowsers: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListBrowsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBrowsersCommandOutput, NonNullable<ListBrowsersCommandOutput["browserSummaries"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListBrowsersCommandInput,
  ListBrowsersCommandOutput,
  NonNullable<ListBrowsersCommandOutput["browserSummaries"]>[number]
>(BedrockAgentCoreControlClient, ListBrowsersCommand, "nextToken", "nextToken", "maxResults", "browserSummaries");
