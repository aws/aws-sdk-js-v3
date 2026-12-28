// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMembershipsCommand,
  ListMembershipsCommandInput,
  ListMembershipsCommandOutput,
} from "../commands/ListMembershipsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemberships: (
  config: DeadlinePaginationConfiguration,
  input: ListMembershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembershipsCommandOutput, NonNullable<ListMembershipsCommandOutput["memberships"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListMembershipsCommandInput,
  ListMembershipsCommandOutput,
  NonNullable<ListMembershipsCommandOutput["memberships"]>[number]
>(DeadlineClient, ListMembershipsCommand, "nextToken", "nextToken", "maxResults", "memberships");
