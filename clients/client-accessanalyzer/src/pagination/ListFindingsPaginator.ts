// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ListFindingsCommand,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
} from "../commands/ListFindingsCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindings: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ListFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingsCommandOutput, NonNullable<ListFindingsCommandOutput["findings"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
  NonNullable<ListFindingsCommandOutput["findings"]>[number]
>(AccessAnalyzerClient, ListFindingsCommand, "nextToken", "nextToken", "maxResults", "findings");
