// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<SearchInventoryCommandOutput> = createPaginator<
  ACMPaginationConfiguration,
  SearchInventoryCommandInput,
  SearchInventoryCommandOutput
>(ACMClient, SearchInventoryCommand, "NextToken", "NextToken", "MaxResults");
