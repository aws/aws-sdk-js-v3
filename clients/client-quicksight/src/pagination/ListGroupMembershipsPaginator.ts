// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupMembershipsCommand,
  ListGroupMembershipsCommandInput,
  ListGroupMembershipsCommandOutput,
} from "../commands/ListGroupMembershipsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupMemberships: (
  config: QuickSightPaginationConfiguration,
  input: ListGroupMembershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupMembershipsCommandOutput, NonNullable<ListGroupMembershipsCommandOutput["GroupMemberList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListGroupMembershipsCommandInput,
  ListGroupMembershipsCommandOutput,
  NonNullable<ListGroupMembershipsCommandOutput["GroupMemberList"]>[number]
>(QuickSightClient, ListGroupMembershipsCommand, "NextToken", "NextToken", "MaxResults", "GroupMemberList");
