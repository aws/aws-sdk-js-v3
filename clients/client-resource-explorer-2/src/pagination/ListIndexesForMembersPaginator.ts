// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIndexesForMembersCommand,
  ListIndexesForMembersCommandInput,
  ListIndexesForMembersCommandOutput,
} from "../commands/ListIndexesForMembersCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIndexesForMembers: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListIndexesForMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIndexesForMembersCommandOutput, NonNullable<ListIndexesForMembersCommandOutput["Indexes"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListIndexesForMembersCommandInput,
  ListIndexesForMembersCommandOutput,
  NonNullable<ListIndexesForMembersCommandOutput["Indexes"]>[number]
>(ResourceExplorer2Client, ListIndexesForMembersCommand, "NextToken", "NextToken", "MaxResults", "Indexes");
