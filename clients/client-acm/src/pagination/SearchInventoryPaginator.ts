// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  SearchInventoryCommand,
  SearchInventoryCommandInput,
  SearchInventoryCommandOutput,
} from "../commands/SearchInventoryCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchInventory: (
  config: ACMPaginationConfiguration,
  input: SearchInventoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchInventoryCommandOutput, NonNullable<SearchInventoryCommandOutput["Certificates"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  SearchInventoryCommandInput,
  SearchInventoryCommandOutput,
  NonNullable<SearchInventoryCommandOutput["Certificates"]>[number]
>(ACMClient, SearchInventoryCommand, "NextToken", "NextToken", "MaxResults", "Certificates");
