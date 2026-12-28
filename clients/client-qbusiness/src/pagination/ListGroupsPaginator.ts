// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListGroupsCommand, ListGroupsCommandInput, ListGroupsCommandOutput } from "../commands/ListGroupsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroups: (
  config: QBusinessPaginationConfiguration,
  input: ListGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupsCommandOutput, NonNullable<ListGroupsCommandOutput["items"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListGroupsCommandInput,
  ListGroupsCommandOutput,
  NonNullable<ListGroupsCommandOutput["items"]>[number]
>(QBusinessClient, ListGroupsCommand, "nextToken", "nextToken", "maxResults", "items");
