// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListAnalysisTemplatesCommand,
  ListAnalysisTemplatesCommandInput,
  ListAnalysisTemplatesCommandOutput,
} from "../commands/ListAnalysisTemplatesCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalysisTemplates: (
  config: CleanRoomsPaginationConfiguration,
  input: ListAnalysisTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalysisTemplatesCommandOutput, NonNullable<ListAnalysisTemplatesCommandOutput["analysisTemplateSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListAnalysisTemplatesCommandInput,
  ListAnalysisTemplatesCommandOutput,
  NonNullable<ListAnalysisTemplatesCommandOutput["analysisTemplateSummaries"]>[number]
>(CleanRoomsClient, ListAnalysisTemplatesCommand, "nextToken", "nextToken", "maxResults", "analysisTemplateSummaries");
