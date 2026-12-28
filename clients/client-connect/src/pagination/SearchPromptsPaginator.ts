// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchPromptsCommand,
  SearchPromptsCommandInput,
  SearchPromptsCommandOutput,
} from "../commands/SearchPromptsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchPrompts: (
  config: ConnectPaginationConfiguration,
  input: SearchPromptsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchPromptsCommandOutput, NonNullable<SearchPromptsCommandOutput["Prompts"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchPromptsCommandInput,
  SearchPromptsCommandOutput,
  NonNullable<SearchPromptsCommandOutput["Prompts"]>[number]
>(ConnectClient, SearchPromptsCommand, "NextToken", "NextToken", "MaxResults", "Prompts");
