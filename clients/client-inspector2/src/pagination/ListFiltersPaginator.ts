// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFiltersCommand, ListFiltersCommandInput, ListFiltersCommandOutput } from "../commands/ListFiltersCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFilters: (
  config: Inspector2PaginationConfiguration,
  input: ListFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFiltersCommandOutput, NonNullable<ListFiltersCommandOutput["filters"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListFiltersCommandInput,
  ListFiltersCommandOutput,
  NonNullable<ListFiltersCommandOutput["filters"]>[number]
>(Inspector2Client, ListFiltersCommand, "nextToken", "nextToken", "maxResults", "filters");
