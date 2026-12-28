// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListGroupsCommand, ListGroupsCommandInput, ListGroupsCommandOutput } from "../commands/ListGroupsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroups: (
  config: QuickSightPaginationConfiguration,
  input: ListGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupsCommandOutput, NonNullable<ListGroupsCommandOutput["GroupList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListGroupsCommandInput,
  ListGroupsCommandOutput,
  NonNullable<ListGroupsCommandOutput["GroupList"]>[number]
>(QuickSightClient, ListGroupsCommand, "NextToken", "NextToken", "MaxResults", "GroupList");
