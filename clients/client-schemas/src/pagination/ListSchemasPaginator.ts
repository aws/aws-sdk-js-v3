// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSchemasCommand, ListSchemasCommandInput, ListSchemasCommandOutput } from "../commands/ListSchemasCommand";
import { SchemasClient } from "../SchemasClient";
import type { SchemasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemas: (
  config: SchemasPaginationConfiguration,
  input: ListSchemasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemasCommandOutput, NonNullable<ListSchemasCommandOutput["Schemas"]>[number]> = createPaginator<
  SchemasPaginationConfiguration,
  ListSchemasCommandInput,
  ListSchemasCommandOutput,
  NonNullable<ListSchemasCommandOutput["Schemas"]>[number]
>(SchemasClient, ListSchemasCommand, "NextToken", "NextToken", "Limit", "Schemas");
