// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ListAccessPreviewFindingsCommand,
  ListAccessPreviewFindingsCommandInput,
  ListAccessPreviewFindingsCommandOutput,
} from "../commands/ListAccessPreviewFindingsCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessPreviewFindings: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ListAccessPreviewFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessPreviewFindingsCommandOutput, NonNullable<ListAccessPreviewFindingsCommandOutput["findings"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ListAccessPreviewFindingsCommandInput,
  ListAccessPreviewFindingsCommandOutput,
  NonNullable<ListAccessPreviewFindingsCommandOutput["findings"]>[number]
>(AccessAnalyzerClient, ListAccessPreviewFindingsCommand, "nextToken", "nextToken", "maxResults", "findings");
