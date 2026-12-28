// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTestCasesCommand,
  ListTestCasesCommandInput,
  ListTestCasesCommandOutput,
} from "../commands/ListTestCasesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTestCases: (
  config: ConnectPaginationConfiguration,
  input: ListTestCasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestCasesCommandOutput, NonNullable<ListTestCasesCommandOutput["TestCaseSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListTestCasesCommandInput,
  ListTestCasesCommandOutput,
  NonNullable<ListTestCasesCommandOutput["TestCaseSummaryList"]>[number]
>(ConnectClient, ListTestCasesCommand, "NextToken", "NextToken", "MaxResults", "TestCaseSummaryList");
