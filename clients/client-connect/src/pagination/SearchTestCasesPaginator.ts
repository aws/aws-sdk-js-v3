// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchTestCasesCommand,
  SearchTestCasesCommandInput,
  SearchTestCasesCommandOutput,
} from "../commands/SearchTestCasesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchTestCases: (
  config: ConnectPaginationConfiguration,
  input: SearchTestCasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchTestCasesCommandOutput, NonNullable<SearchTestCasesCommandOutput["TestCases"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchTestCasesCommandInput,
  SearchTestCasesCommandOutput,
  NonNullable<SearchTestCasesCommandOutput["TestCases"]>[number]
>(ConnectClient, SearchTestCasesCommand, "NextToken", "NextToken", "MaxResults", "TestCases");
