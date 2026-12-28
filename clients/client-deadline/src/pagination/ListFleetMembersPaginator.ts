// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFleetMembersCommand,
  ListFleetMembersCommandInput,
  ListFleetMembersCommandOutput,
} from "../commands/ListFleetMembersCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFleetMembers: (
  config: DeadlinePaginationConfiguration,
  input: ListFleetMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFleetMembersCommandOutput, NonNullable<ListFleetMembersCommandOutput["members"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListFleetMembersCommandInput,
  ListFleetMembersCommandOutput,
  NonNullable<ListFleetMembersCommandOutput["members"]>[number]
>(DeadlineClient, ListFleetMembersCommand, "nextToken", "nextToken", "maxResults", "members");
