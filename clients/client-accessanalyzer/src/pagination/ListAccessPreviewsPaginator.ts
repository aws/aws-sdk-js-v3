// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ListAccessPreviewsCommand,
  ListAccessPreviewsCommandInput,
  ListAccessPreviewsCommandOutput,
} from "../commands/ListAccessPreviewsCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessPreviews: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ListAccessPreviewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessPreviewsCommandOutput, NonNullable<ListAccessPreviewsCommandOutput["accessPreviews"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ListAccessPreviewsCommandInput,
  ListAccessPreviewsCommandOutput,
  NonNullable<ListAccessPreviewsCommandOutput["accessPreviews"]>[number]
>(AccessAnalyzerClient, ListAccessPreviewsCommand, "nextToken", "nextToken", "maxResults", "accessPreviews");
