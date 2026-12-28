// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListGroupsCommand, ListGroupsCommandInput, ListGroupsCommandOutput } from "../commands/ListGroupsCommand";
import { KiroAdminClient } from "../KiroAdminClient";
import type { KiroAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroups: (
  config: KiroAdminPaginationConfiguration,
  input: ListGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupsCommandOutput, NonNullable<ListGroupsCommandOutput["groups"]>[number]> = createPaginator<
  KiroAdminPaginationConfiguration,
  ListGroupsCommandInput,
  ListGroupsCommandOutput,
  NonNullable<ListGroupsCommandOutput["groups"]>[number]
>(KiroAdminClient, ListGroupsCommand, "nextToken", "nextToken", "maxResults", "groups");
