// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstanceProfileTagsCommand,
  ListInstanceProfileTagsCommandInput,
  ListInstanceProfileTagsCommandOutput,
} from "../commands/ListInstanceProfileTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstanceProfileTags: (
  config: IAMPaginationConfiguration,
  input: ListInstanceProfileTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstanceProfileTagsCommandOutput, NonNullable<ListInstanceProfileTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListInstanceProfileTagsCommandInput,
  ListInstanceProfileTagsCommandOutput,
  NonNullable<ListInstanceProfileTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListInstanceProfileTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
