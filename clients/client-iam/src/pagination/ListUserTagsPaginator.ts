// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUserTagsCommand,
  ListUserTagsCommandInput,
  ListUserTagsCommandOutput,
} from "../commands/ListUserTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserTags: (
  config: IAMPaginationConfiguration,
  input: ListUserTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserTagsCommandOutput, NonNullable<ListUserTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListUserTagsCommandInput,
  ListUserTagsCommandOutput,
  NonNullable<ListUserTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListUserTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
