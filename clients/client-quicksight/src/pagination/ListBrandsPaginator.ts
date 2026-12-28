// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBrandsCommand, ListBrandsCommandInput, ListBrandsCommandOutput } from "../commands/ListBrandsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBrands: (
  config: QuickSightPaginationConfiguration,
  input: ListBrandsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBrandsCommandOutput, NonNullable<ListBrandsCommandOutput["Brands"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListBrandsCommandInput,
  ListBrandsCommandOutput,
  NonNullable<ListBrandsCommandOutput["Brands"]>[number]
>(QuickSightClient, ListBrandsCommand, "NextToken", "NextToken", "MaxResults", "Brands");
