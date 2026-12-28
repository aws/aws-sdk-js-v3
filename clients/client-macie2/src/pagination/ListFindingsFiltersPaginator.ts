// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFindingsFiltersCommand,
  ListFindingsFiltersCommandInput,
  ListFindingsFiltersCommandOutput,
} from "../commands/ListFindingsFiltersCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindingsFilters: (
  config: Macie2PaginationConfiguration,
  input: ListFindingsFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingsFiltersCommandOutput, NonNullable<ListFindingsFiltersCommandOutput["findingsFilterListItems"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListFindingsFiltersCommandInput,
  ListFindingsFiltersCommandOutput,
  NonNullable<ListFindingsFiltersCommandOutput["findingsFilterListItems"]>[number]
>(Macie2Client, ListFindingsFiltersCommand, "nextToken", "nextToken", "maxResults", "findingsFilterListItems");
