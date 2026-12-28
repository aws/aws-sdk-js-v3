// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCatalogItemsCommand,
  ListCatalogItemsCommandInput,
  ListCatalogItemsCommandOutput,
} from "../commands/ListCatalogItemsCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCatalogItems: (
  config: OutpostsPaginationConfiguration,
  input: ListCatalogItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCatalogItemsCommandOutput, NonNullable<ListCatalogItemsCommandOutput["CatalogItems"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListCatalogItemsCommandInput,
  ListCatalogItemsCommandOutput,
  NonNullable<ListCatalogItemsCommandOutput["CatalogItems"]>[number]
>(OutpostsClient, ListCatalogItemsCommand, "NextToken", "NextToken", "MaxResults", "CatalogItems");
