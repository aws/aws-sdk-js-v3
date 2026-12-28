// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupsForMemberCommand,
  ListGroupsForMemberCommandInput,
  ListGroupsForMemberCommandOutput,
} from "../commands/ListGroupsForMemberCommand";
import { DirectoryServiceDataClient } from "../DirectoryServiceDataClient";
import type { DirectoryServiceDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupsForMember: (
  config: DirectoryServiceDataPaginationConfiguration,
  input: ListGroupsForMemberCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupsForMemberCommandOutput, NonNullable<ListGroupsForMemberCommandOutput["Groups"]>[number]> = createPaginator<
  DirectoryServiceDataPaginationConfiguration,
  ListGroupsForMemberCommandInput,
  ListGroupsForMemberCommandOutput,
  NonNullable<ListGroupsForMemberCommandOutput["Groups"]>[number]
>(DirectoryServiceDataClient, ListGroupsForMemberCommand, "NextToken", "NextToken", "MaxResults", "Groups");
