// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupSearchClient } from "../BackupSearchClient";
import {
  ListSearchJobResultsCommand,
  ListSearchJobResultsCommandInput,
  ListSearchJobResultsCommandOutput,
} from "../commands/ListSearchJobResultsCommand";
import type { BackupSearchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSearchJobResults: (
  config: BackupSearchPaginationConfiguration,
  input: ListSearchJobResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSearchJobResultsCommandOutput, NonNullable<ListSearchJobResultsCommandOutput["Results"]>[number]> = createPaginator<
  BackupSearchPaginationConfiguration,
  ListSearchJobResultsCommandInput,
  ListSearchJobResultsCommandOutput,
  NonNullable<ListSearchJobResultsCommandOutput["Results"]>[number]
>(BackupSearchClient, ListSearchJobResultsCommand, "NextToken", "NextToken", "MaxResults", "Results");
