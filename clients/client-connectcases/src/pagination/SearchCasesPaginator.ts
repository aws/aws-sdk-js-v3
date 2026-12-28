// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchCasesCommand, SearchCasesCommandInput, SearchCasesCommandOutput } from "../commands/SearchCasesCommand";
import { ConnectCasesClient } from "../ConnectCasesClient";
import type { ConnectCasesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchCases: (
  config: ConnectCasesPaginationConfiguration,
  input: SearchCasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchCasesCommandOutput, NonNullable<SearchCasesCommandOutput["cases"]>[number]> = createPaginator<
  ConnectCasesPaginationConfiguration,
  SearchCasesCommandInput,
  SearchCasesCommandOutput,
  NonNullable<SearchCasesCommandOutput["cases"]>[number]
>(ConnectCasesClient, SearchCasesCommand, "nextToken", "nextToken", "maxResults", "cases");
