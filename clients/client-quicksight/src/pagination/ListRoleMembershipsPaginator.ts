// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRoleMembershipsCommand,
  ListRoleMembershipsCommandInput,
  ListRoleMembershipsCommandOutput,
} from "../commands/ListRoleMembershipsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoleMemberships: (
  config: QuickSightPaginationConfiguration,
  input: ListRoleMembershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoleMembershipsCommandOutput, NonNullable<ListRoleMembershipsCommandOutput["MembersList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListRoleMembershipsCommandInput,
  ListRoleMembershipsCommandOutput,
  NonNullable<ListRoleMembershipsCommandOutput["MembersList"]>[number]
>(QuickSightClient, ListRoleMembershipsCommand, "NextToken", "NextToken", "MaxResults", "MembersList");
