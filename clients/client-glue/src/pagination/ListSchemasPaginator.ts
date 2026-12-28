// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSchemasCommand, ListSchemasCommandInput, ListSchemasCommandOutput } from "../commands/ListSchemasCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemas: (
  config: GluePaginationConfiguration,
  input: ListSchemasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemasCommandOutput, NonNullable<ListSchemasCommandOutput["Schemas"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListSchemasCommandInput,
  ListSchemasCommandOutput,
  NonNullable<ListSchemasCommandOutput["Schemas"]>[number]
>(GlueClient, ListSchemasCommand, "NextToken", "NextToken", "MaxResults", "Schemas");
