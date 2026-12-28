// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListMembersCommand, ListMembersCommandInput, ListMembersCommandOutput } from "../commands/ListMembersCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMembers: (
  config: Macie2PaginationConfiguration,
  input: ListMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembersCommandOutput, NonNullable<ListMembersCommandOutput["members"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListMembersCommandInput,
  ListMembersCommandOutput,
  NonNullable<ListMembersCommandOutput["members"]>[number]
>(Macie2Client, ListMembersCommand, "nextToken", "nextToken", "maxResults", "members");
