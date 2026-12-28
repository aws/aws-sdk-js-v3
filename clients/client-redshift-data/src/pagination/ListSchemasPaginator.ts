// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSchemasCommand, ListSchemasCommandInput, ListSchemasCommandOutput } from "../commands/ListSchemasCommand";
import { RedshiftDataClient } from "../RedshiftDataClient";
import type { RedshiftDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemas: (
  config: RedshiftDataPaginationConfiguration,
  input: ListSchemasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemasCommandOutput, NonNullable<ListSchemasCommandOutput["Schemas"]>[number]> = createPaginator<
  RedshiftDataPaginationConfiguration,
  ListSchemasCommandInput,
  ListSchemasCommandOutput,
  NonNullable<ListSchemasCommandOutput["Schemas"]>[number]
>(RedshiftDataClient, ListSchemasCommand, "NextToken", "NextToken", "MaxResults", "Schemas");
