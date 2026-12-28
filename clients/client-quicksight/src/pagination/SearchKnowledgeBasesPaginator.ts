// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchKnowledgeBasesCommand,
  SearchKnowledgeBasesCommandInput,
  SearchKnowledgeBasesCommandOutput,
} from "../commands/SearchKnowledgeBasesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchKnowledgeBases: (
  config: QuickSightPaginationConfiguration,
  input: SearchKnowledgeBasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchKnowledgeBasesCommandOutput, NonNullable<SearchKnowledgeBasesCommandOutput["KnowledgeBaseSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchKnowledgeBasesCommandInput,
  SearchKnowledgeBasesCommandOutput,
  NonNullable<SearchKnowledgeBasesCommandOutput["KnowledgeBaseSummaries"]>[number]
>(QuickSightClient, SearchKnowledgeBasesCommand, "NextToken", "NextToken", "MaxResults", "KnowledgeBaseSummaries");
