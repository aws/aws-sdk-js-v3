// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPromptsCommand, ListPromptsCommandInput, ListPromptsCommandOutput } from "../commands/ListPromptsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrompts: (
  config: ConnectPaginationConfiguration,
  input: ListPromptsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPromptsCommandOutput, NonNullable<ListPromptsCommandOutput["PromptSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListPromptsCommandInput,
  ListPromptsCommandOutput,
  NonNullable<ListPromptsCommandOutput["PromptSummaryList"]>[number]
>(ConnectClient, ListPromptsCommand, "NextToken", "NextToken", "MaxResults", "PromptSummaryList");
