// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyTagsCommand,
  ListPolicyTagsCommandInput,
  ListPolicyTagsCommandOutput,
} from "../commands/ListPolicyTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyTags: (
  config: IAMPaginationConfiguration,
  input: ListPolicyTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyTagsCommandOutput, NonNullable<ListPolicyTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListPolicyTagsCommandInput,
  ListPolicyTagsCommandOutput,
  NonNullable<ListPolicyTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListPolicyTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
