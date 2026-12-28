// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAllowListsCommand,
  ListAllowListsCommandInput,
  ListAllowListsCommandOutput,
} from "../commands/ListAllowListsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAllowLists: (
  config: Macie2PaginationConfiguration,
  input: ListAllowListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAllowListsCommandOutput, NonNullable<ListAllowListsCommandOutput["allowLists"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListAllowListsCommandInput,
  ListAllowListsCommandOutput,
  NonNullable<ListAllowListsCommandOutput["allowLists"]>[number]
>(Macie2Client, ListAllowListsCommand, "nextToken", "nextToken", "maxResults", "allowLists");
