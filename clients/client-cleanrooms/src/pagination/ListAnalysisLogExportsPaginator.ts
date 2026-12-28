// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListAnalysisLogExportsCommand,
  ListAnalysisLogExportsCommandInput,
  ListAnalysisLogExportsCommandOutput,
} from "../commands/ListAnalysisLogExportsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalysisLogExports: (
  config: CleanRoomsPaginationConfiguration,
  input: ListAnalysisLogExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalysisLogExportsCommandOutput, NonNullable<ListAnalysisLogExportsCommandOutput["analysisLogExports"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListAnalysisLogExportsCommandInput,
  ListAnalysisLogExportsCommandOutput,
  NonNullable<ListAnalysisLogExportsCommandOutput["analysisLogExports"]>[number]
>(CleanRoomsClient, ListAnalysisLogExportsCommand, "nextToken", "nextToken", "maxResults", "analysisLogExports");
