// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSchemaVersionsCommand,
  ListSchemaVersionsCommandInput,
  ListSchemaVersionsCommandOutput,
} from "../commands/ListSchemaVersionsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemaVersions: (
  config: GluePaginationConfiguration,
  input: ListSchemaVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemaVersionsCommandOutput, NonNullable<ListSchemaVersionsCommandOutput["Schemas"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListSchemaVersionsCommandInput,
  ListSchemaVersionsCommandOutput,
  NonNullable<ListSchemaVersionsCommandOutput["Schemas"]>[number]
>(GlueClient, ListSchemaVersionsCommand, "NextToken", "NextToken", "MaxResults", "Schemas");
