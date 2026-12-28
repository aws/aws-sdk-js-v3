// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupsForUserCommand,
  ListGroupsForUserCommandInput,
  ListGroupsForUserCommandOutput,
} from "../commands/ListGroupsForUserCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupsForUser: (
  config: IAMPaginationConfiguration,
  input: ListGroupsForUserCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupsForUserCommandOutput, NonNullable<ListGroupsForUserCommandOutput["Groups"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListGroupsForUserCommandInput,
  ListGroupsForUserCommandOutput,
  NonNullable<ListGroupsForUserCommandOutput["Groups"]>[number]
>(IAMClient, ListGroupsForUserCommand, "Marker", "Marker", "MaxItems", "Groups");
