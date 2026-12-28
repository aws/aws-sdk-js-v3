// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSchemasCommand, ListSchemasCommandInput, ListSchemasCommandOutput } from "../commands/ListSchemasCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemas: (
  config: PersonalizePaginationConfiguration,
  input: ListSchemasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemasCommandOutput, NonNullable<ListSchemasCommandOutput["schemas"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListSchemasCommandInput,
  ListSchemasCommandOutput,
  NonNullable<ListSchemasCommandOutput["schemas"]>[number]
>(PersonalizeClient, ListSchemasCommand, "nextToken", "nextToken", "maxResults", "schemas");
