// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFarmMembersCommand,
  ListFarmMembersCommandInput,
  ListFarmMembersCommandOutput,
} from "../commands/ListFarmMembersCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFarmMembers: (
  config: DeadlinePaginationConfiguration,
  input: ListFarmMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFarmMembersCommandOutput, NonNullable<ListFarmMembersCommandOutput["members"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListFarmMembersCommandInput,
  ListFarmMembersCommandOutput,
  NonNullable<ListFarmMembersCommandOutput["members"]>[number]
>(DeadlineClient, ListFarmMembersCommand, "nextToken", "nextToken", "maxResults", "members");
