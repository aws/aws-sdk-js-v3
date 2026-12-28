// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupMembersCommand,
  ListGroupMembersCommandInput,
  ListGroupMembersCommandOutput,
} from "../commands/ListGroupMembersCommand";
import { DirectoryServiceDataClient } from "../DirectoryServiceDataClient";
import type { DirectoryServiceDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupMembers: (
  config: DirectoryServiceDataPaginationConfiguration,
  input: ListGroupMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupMembersCommandOutput, NonNullable<ListGroupMembersCommandOutput["Members"]>[number]> = createPaginator<
  DirectoryServiceDataPaginationConfiguration,
  ListGroupMembersCommandInput,
  ListGroupMembersCommandOutput,
  NonNullable<ListGroupMembersCommandOutput["Members"]>[number]
>(DirectoryServiceDataClient, ListGroupMembersCommand, "NextToken", "NextToken", "MaxResults", "Members");
