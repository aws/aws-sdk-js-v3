// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFormTypesCommand,
  ListFormTypesCommandInput,
  ListFormTypesCommandOutput,
} from "../commands/ListFormTypesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFormTypes: (
  config: GluePaginationConfiguration,
  input: ListFormTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFormTypesCommandOutput, NonNullable<ListFormTypesCommandOutput["Items"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListFormTypesCommandInput,
  ListFormTypesCommandOutput,
  NonNullable<ListFormTypesCommandOutput["Items"]>[number]
>(GlueClient, ListFormTypesCommand, "NextToken", "NextToken", "MaxResults", "Items");
