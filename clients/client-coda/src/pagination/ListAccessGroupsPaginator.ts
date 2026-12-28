// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CODAClient } from "../CODAClient";
import {
  ListAccessGroupsCommand,
  ListAccessGroupsCommandInput,
  ListAccessGroupsCommandOutput,
} from "../commands/ListAccessGroupsCommand";
import type { CODAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessGroups: (
  config: CODAPaginationConfiguration,
  input: ListAccessGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessGroupsCommandOutput, NonNullable<ListAccessGroupsCommandOutput["AccessGroups"]>[number]> = createPaginator<
  CODAPaginationConfiguration,
  ListAccessGroupsCommandInput,
  ListAccessGroupsCommandOutput,
  NonNullable<ListAccessGroupsCommandOutput["AccessGroups"]>[number]
>(CODAClient, ListAccessGroupsCommand, "NextToken", "NextToken", "MaxResults", "AccessGroups");
