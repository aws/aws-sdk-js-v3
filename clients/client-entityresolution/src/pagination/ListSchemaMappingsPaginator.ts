// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSchemaMappingsCommand,
  ListSchemaMappingsCommandInput,
  ListSchemaMappingsCommandOutput,
} from "../commands/ListSchemaMappingsCommand";
import { EntityResolutionClient } from "../EntityResolutionClient";
import type { EntityResolutionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemaMappings: (
  config: EntityResolutionPaginationConfiguration,
  input: ListSchemaMappingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemaMappingsCommandOutput, NonNullable<ListSchemaMappingsCommandOutput["schemaList"]>[number]> = createPaginator<
  EntityResolutionPaginationConfiguration,
  ListSchemaMappingsCommandInput,
  ListSchemaMappingsCommandOutput,
  NonNullable<ListSchemaMappingsCommandOutput["schemaList"]>[number]
>(EntityResolutionClient, ListSchemaMappingsCommand, "nextToken", "nextToken", "maxResults", "schemaList");
