// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import { ListSchemasCommand, ListSchemasCommandInput, ListSchemasCommandOutput } from "../commands/ListSchemasCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemas: (
  config: CleanRoomsPaginationConfiguration,
  input: ListSchemasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemasCommandOutput, NonNullable<ListSchemasCommandOutput["schemaSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListSchemasCommandInput,
  ListSchemasCommandOutput,
  NonNullable<ListSchemasCommandOutput["schemaSummaries"]>[number]
>(CleanRoomsClient, ListSchemasCommand, "nextToken", "nextToken", "maxResults", "schemaSummaries");
