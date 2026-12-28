// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFolderMembersCommand,
  ListFolderMembersCommandInput,
  ListFolderMembersCommandOutput,
} from "../commands/ListFolderMembersCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFolderMembers: (
  config: QuickSightPaginationConfiguration,
  input: ListFolderMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFolderMembersCommandOutput, NonNullable<ListFolderMembersCommandOutput["FolderMemberList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListFolderMembersCommandInput,
  ListFolderMembersCommandOutput,
  NonNullable<ListFolderMembersCommandOutput["FolderMemberList"]>[number]
>(QuickSightClient, ListFolderMembersCommand, "NextToken", "NextToken", "MaxResults", "FolderMemberList");
