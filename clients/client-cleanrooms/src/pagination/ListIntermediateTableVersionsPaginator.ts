// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListIntermediateTableVersionsCommand,
  ListIntermediateTableVersionsCommandInput,
  ListIntermediateTableVersionsCommandOutput,
} from "../commands/ListIntermediateTableVersionsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntermediateTableVersions: (
  config: CleanRoomsPaginationConfiguration,
  input: ListIntermediateTableVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntermediateTableVersionsCommandOutput, NonNullable<ListIntermediateTableVersionsCommandOutput["intermediateTableVersionSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListIntermediateTableVersionsCommandInput,
  ListIntermediateTableVersionsCommandOutput,
  NonNullable<ListIntermediateTableVersionsCommandOutput["intermediateTableVersionSummaries"]>[number]
>(CleanRoomsClient, ListIntermediateTableVersionsCommand, "nextToken", "nextToken", "maxResults", "intermediateTableVersionSummaries");
