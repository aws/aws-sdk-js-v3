// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMembershipsCommand,
  ListMembershipsCommandInput,
  ListMembershipsCommandOutput,
} from "../commands/ListMembershipsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemberships: (
  config: SecurityAgentPaginationConfiguration,
  input: ListMembershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembershipsCommandOutput, NonNullable<ListMembershipsCommandOutput["membershipSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListMembershipsCommandInput,
  ListMembershipsCommandOutput,
  NonNullable<ListMembershipsCommandOutput["membershipSummaries"]>[number]
>(SecurityAgentClient, ListMembershipsCommand, "nextToken", "nextToken", "maxResults", "membershipSummaries");
