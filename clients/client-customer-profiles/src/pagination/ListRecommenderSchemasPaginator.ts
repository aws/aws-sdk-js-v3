// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommenderSchemasCommand,
  ListRecommenderSchemasCommandInput,
  ListRecommenderSchemasCommandOutput,
} from "../commands/ListRecommenderSchemasCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommenderSchemas: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListRecommenderSchemasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommenderSchemasCommandOutput, NonNullable<ListRecommenderSchemasCommandOutput["RecommenderSchemas"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListRecommenderSchemasCommandInput,
  ListRecommenderSchemasCommandOutput,
  NonNullable<ListRecommenderSchemasCommandOutput["RecommenderSchemas"]>[number]
>(CustomerProfilesClient, ListRecommenderSchemasCommand, "NextToken", "NextToken", "MaxResults", "RecommenderSchemas");
