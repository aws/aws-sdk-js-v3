// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFiltersCommand, ListFiltersCommandInput, ListFiltersCommandOutput } from "../commands/ListFiltersCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFilters: (
  config: GuardDutyPaginationConfiguration,
  input: ListFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFiltersCommandOutput, NonNullable<ListFiltersCommandOutput["FilterNames"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListFiltersCommandInput,
  ListFiltersCommandOutput,
  NonNullable<ListFiltersCommandOutput["FilterNames"]>[number]
>(GuardDutyClient, ListFiltersCommand, "NextToken", "NextToken", "MaxResults", "FilterNames");
