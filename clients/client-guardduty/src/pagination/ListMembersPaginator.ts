// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListMembersCommand, ListMembersCommandInput, ListMembersCommandOutput } from "../commands/ListMembersCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMembers: (
  config: GuardDutyPaginationConfiguration,
  input: ListMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembersCommandOutput, NonNullable<ListMembersCommandOutput["Members"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListMembersCommandInput,
  ListMembersCommandOutput,
  NonNullable<ListMembersCommandOutput["Members"]>[number]
>(GuardDutyClient, ListMembersCommand, "NextToken", "NextToken", "MaxResults", "Members");
