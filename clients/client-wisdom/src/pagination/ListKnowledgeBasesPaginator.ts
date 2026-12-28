// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListKnowledgeBasesCommand,
  ListKnowledgeBasesCommandInput,
  ListKnowledgeBasesCommandOutput,
} from "../commands/ListKnowledgeBasesCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKnowledgeBases: (
  config: WisdomPaginationConfiguration,
  input: ListKnowledgeBasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKnowledgeBasesCommandOutput, NonNullable<ListKnowledgeBasesCommandOutput["knowledgeBaseSummaries"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  ListKnowledgeBasesCommandInput,
  ListKnowledgeBasesCommandOutput,
  NonNullable<ListKnowledgeBasesCommandOutput["knowledgeBaseSummaries"]>[number]
>(WisdomClient, ListKnowledgeBasesCommand, "nextToken", "nextToken", "maxResults", "knowledgeBaseSummaries");
