// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubCheckResultsCommand,
  ListSubCheckResultsCommandInput,
  ListSubCheckResultsCommandOutput,
} from "../commands/ListSubCheckResultsCommand";
import { SsmSapClient } from "../SsmSapClient";
import type { SsmSapPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubCheckResults: (
  config: SsmSapPaginationConfiguration,
  input: ListSubCheckResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubCheckResultsCommandOutput, NonNullable<ListSubCheckResultsCommandOutput["SubCheckResults"]>[number]> = createPaginator<
  SsmSapPaginationConfiguration,
  ListSubCheckResultsCommandInput,
  ListSubCheckResultsCommandOutput,
  NonNullable<ListSubCheckResultsCommandOutput["SubCheckResults"]>[number]
>(SsmSapClient, ListSubCheckResultsCommand, "NextToken", "NextToken", "MaxResults", "SubCheckResults");
