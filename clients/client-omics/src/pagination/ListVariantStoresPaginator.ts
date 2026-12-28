// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVariantStoresCommand,
  ListVariantStoresCommandInput,
  ListVariantStoresCommandOutput,
} from "../commands/ListVariantStoresCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVariantStores: (
  config: OmicsPaginationConfiguration,
  input: ListVariantStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVariantStoresCommandOutput, NonNullable<ListVariantStoresCommandOutput["variantStores"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListVariantStoresCommandInput,
  ListVariantStoresCommandOutput,
  NonNullable<ListVariantStoresCommandOutput["variantStores"]>[number]
>(OmicsClient, ListVariantStoresCommand, "nextToken", "nextToken", "maxResults", "variantStores");
