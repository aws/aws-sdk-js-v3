// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSchemaVersionsCommand,
  ListSchemaVersionsCommandInput,
  ListSchemaVersionsCommandOutput,
} from "../commands/ListSchemaVersionsCommand";
import { SchemasClient } from "../SchemasClient";
import type { SchemasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemaVersions: (
  config: SchemasPaginationConfiguration,
  input: ListSchemaVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemaVersionsCommandOutput, NonNullable<ListSchemaVersionsCommandOutput["SchemaVersions"]>[number]> = createPaginator<
  SchemasPaginationConfiguration,
  ListSchemaVersionsCommandInput,
  ListSchemaVersionsCommandOutput,
  NonNullable<ListSchemaVersionsCommandOutput["SchemaVersions"]>[number]
>(SchemasClient, ListSchemaVersionsCommand, "NextToken", "NextToken", "Limit", "SchemaVersions");
