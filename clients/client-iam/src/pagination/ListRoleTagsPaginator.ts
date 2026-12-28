// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRoleTagsCommand,
  ListRoleTagsCommandInput,
  ListRoleTagsCommandOutput,
} from "../commands/ListRoleTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoleTags: (
  config: IAMPaginationConfiguration,
  input: ListRoleTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoleTagsCommandOutput, NonNullable<ListRoleTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListRoleTagsCommandInput,
  ListRoleTagsCommandOutput,
  NonNullable<ListRoleTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListRoleTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
