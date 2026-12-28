// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchRulesCommand, SearchRulesCommandInput, SearchRulesCommandOutput } from "../commands/SearchRulesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchRules: (
  config: ConnectPaginationConfiguration,
  input: SearchRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchRulesCommandOutput, NonNullable<SearchRulesCommandOutput["Rules"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchRulesCommandInput,
  SearchRulesCommandOutput,
  NonNullable<SearchRulesCommandOutput["Rules"]>[number]
>(ConnectClient, SearchRulesCommand, "NextToken", "NextToken", "MaxResults", "Rules");
