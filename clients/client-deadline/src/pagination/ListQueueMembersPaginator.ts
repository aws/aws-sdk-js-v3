// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQueueMembersCommand,
  ListQueueMembersCommandInput,
  ListQueueMembersCommandOutput,
} from "../commands/ListQueueMembersCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueueMembers: (
  config: DeadlinePaginationConfiguration,
  input: ListQueueMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueueMembersCommandOutput, NonNullable<ListQueueMembersCommandOutput["members"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListQueueMembersCommandInput,
  ListQueueMembersCommandOutput,
  NonNullable<ListQueueMembersCommandOutput["members"]>[number]
>(DeadlineClient, ListQueueMembersCommand, "nextToken", "nextToken", "maxResults", "members");
