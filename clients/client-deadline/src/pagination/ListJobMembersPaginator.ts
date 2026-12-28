// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobMembersCommand,
  ListJobMembersCommandInput,
  ListJobMembersCommandOutput,
} from "../commands/ListJobMembersCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobMembers: (
  config: DeadlinePaginationConfiguration,
  input: ListJobMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobMembersCommandOutput, NonNullable<ListJobMembersCommandOutput["members"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListJobMembersCommandInput,
  ListJobMembersCommandOutput,
  NonNullable<ListJobMembersCommandOutput["members"]>[number]
>(DeadlineClient, ListJobMembersCommand, "nextToken", "nextToken", "maxResults", "members");
