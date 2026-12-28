// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetTypesCommand,
  ListAssetTypesCommandInput,
  ListAssetTypesCommandOutput,
} from "../commands/ListAssetTypesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetTypes: (
  config: GluePaginationConfiguration,
  input: ListAssetTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetTypesCommandOutput, NonNullable<ListAssetTypesCommandOutput["Items"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListAssetTypesCommandInput,
  ListAssetTypesCommandOutput,
  NonNullable<ListAssetTypesCommandOutput["Items"]>[number]
>(GlueClient, ListAssetTypesCommand, "NextToken", "NextToken", "MaxResults", "Items");
