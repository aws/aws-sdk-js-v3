// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchSchemasCommand,
  SearchSchemasCommandInput,
  SearchSchemasCommandOutput,
} from "../commands/SearchSchemasCommand";
import { SchemasClient } from "../SchemasClient";
import type { SchemasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchSchemas: (
  config: SchemasPaginationConfiguration,
  input: SearchSchemasCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchSchemasCommandOutput, NonNullable<SearchSchemasCommandOutput["Schemas"]>[number]> = createPaginator<
  SchemasPaginationConfiguration,
  SearchSchemasCommandInput,
  SearchSchemasCommandOutput,
  NonNullable<SearchSchemasCommandOutput["Schemas"]>[number]
>(SchemasClient, SearchSchemasCommand, "NextToken", "NextToken", "Limit", "Schemas");
