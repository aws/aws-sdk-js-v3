// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListMembersCommand, ListMembersCommandInput, ListMembersCommandOutput } from "../commands/ListMembersCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMembers: (
  config: Inspector2PaginationConfiguration,
  input: ListMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembersCommandOutput, NonNullable<ListMembersCommandOutput["members"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListMembersCommandInput,
  ListMembersCommandOutput,
  NonNullable<ListMembersCommandOutput["members"]>[number]
>(Inspector2Client, ListMembersCommand, "nextToken", "nextToken", "maxResults", "members");
