// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListKnowledgeBasesCommand,
  ListKnowledgeBasesCommandInput,
  ListKnowledgeBasesCommandOutput,
} from "../commands/ListKnowledgeBasesCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKnowledgeBases: (
  config: QConnectPaginationConfiguration,
  input: ListKnowledgeBasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKnowledgeBasesCommandOutput, NonNullable<ListKnowledgeBasesCommandOutput["knowledgeBaseSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListKnowledgeBasesCommandInput,
  ListKnowledgeBasesCommandOutput,
  NonNullable<ListKnowledgeBasesCommandOutput["knowledgeBaseSummaries"]>[number]
>(QConnectClient, ListKnowledgeBasesCommand, "nextToken", "nextToken", "maxResults", "knowledgeBaseSummaries");
