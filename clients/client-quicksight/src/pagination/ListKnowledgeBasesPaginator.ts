// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListKnowledgeBasesCommand,
  ListKnowledgeBasesCommandInput,
  ListKnowledgeBasesCommandOutput,
} from "../commands/ListKnowledgeBasesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKnowledgeBases: (
  config: QuickSightPaginationConfiguration,
  input: ListKnowledgeBasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKnowledgeBasesCommandOutput, NonNullable<ListKnowledgeBasesCommandOutput["KnowledgeBaseSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListKnowledgeBasesCommandInput,
  ListKnowledgeBasesCommandOutput,
  NonNullable<ListKnowledgeBasesCommandOutput["KnowledgeBaseSummaries"]>[number]
>(QuickSightClient, ListKnowledgeBasesCommand, "NextToken", "NextToken", "MaxResults", "KnowledgeBaseSummaries");
