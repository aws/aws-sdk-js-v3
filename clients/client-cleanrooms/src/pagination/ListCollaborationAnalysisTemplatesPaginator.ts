// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListCollaborationAnalysisTemplatesCommand,
  ListCollaborationAnalysisTemplatesCommandInput,
  ListCollaborationAnalysisTemplatesCommandOutput,
} from "../commands/ListCollaborationAnalysisTemplatesCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationAnalysisTemplates: (
  config: CleanRoomsPaginationConfiguration,
  input: ListCollaborationAnalysisTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationAnalysisTemplatesCommandOutput, NonNullable<ListCollaborationAnalysisTemplatesCommandOutput["collaborationAnalysisTemplateSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListCollaborationAnalysisTemplatesCommandInput,
  ListCollaborationAnalysisTemplatesCommandOutput,
  NonNullable<ListCollaborationAnalysisTemplatesCommandOutput["collaborationAnalysisTemplateSummaries"]>[number]
>(CleanRoomsClient, ListCollaborationAnalysisTemplatesCommand, "nextToken", "nextToken", "maxResults", "collaborationAnalysisTemplateSummaries");
