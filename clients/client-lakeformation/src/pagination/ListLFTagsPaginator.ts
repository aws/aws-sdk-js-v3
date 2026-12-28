// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListLFTagsCommand, ListLFTagsCommandInput, ListLFTagsCommandOutput } from "../commands/ListLFTagsCommand";
import { LakeFormationClient } from "../LakeFormationClient";
import type { LakeFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLFTags: (
  config: LakeFormationPaginationConfiguration,
  input: ListLFTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLFTagsCommandOutput, NonNullable<ListLFTagsCommandOutput["LFTags"]>[number]> = createPaginator<
  LakeFormationPaginationConfiguration,
  ListLFTagsCommandInput,
  ListLFTagsCommandOutput,
  NonNullable<ListLFTagsCommandOutput["LFTags"]>[number]
>(LakeFormationClient, ListLFTagsCommand, "NextToken", "NextToken", "MaxResults", "LFTags");
