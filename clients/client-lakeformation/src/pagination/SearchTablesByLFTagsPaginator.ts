// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchTablesByLFTagsCommand,
  SearchTablesByLFTagsCommandInput,
  SearchTablesByLFTagsCommandOutput,
} from "../commands/SearchTablesByLFTagsCommand";
import { LakeFormationClient } from "../LakeFormationClient";
import type { LakeFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchTablesByLFTags: (
  config: LakeFormationPaginationConfiguration,
  input: SearchTablesByLFTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchTablesByLFTagsCommandOutput, NonNullable<SearchTablesByLFTagsCommandOutput["TableList"]>[number]> = createPaginator<
  LakeFormationPaginationConfiguration,
  SearchTablesByLFTagsCommandInput,
  SearchTablesByLFTagsCommandOutput,
  NonNullable<SearchTablesByLFTagsCommandOutput["TableList"]>[number]
>(LakeFormationClient, SearchTablesByLFTagsCommand, "NextToken", "NextToken", "MaxResults", "TableList");
