// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListMembersCommand, ListMembersCommandInput, ListMembersCommandOutput } from "../commands/ListMembersCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMembers: (
  config: SecurityHubPaginationConfiguration,
  input: ListMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembersCommandOutput, NonNullable<ListMembersCommandOutput["Members"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListMembersCommandInput,
  ListMembersCommandOutput,
  NonNullable<ListMembersCommandOutput["Members"]>[number]
>(SecurityHubClient, ListMembersCommand, "NextToken", "NextToken", "MaxResults", "Members");
