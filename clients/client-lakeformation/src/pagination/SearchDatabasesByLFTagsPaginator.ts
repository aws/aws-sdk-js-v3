// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchDatabasesByLFTagsCommand,
  SearchDatabasesByLFTagsCommandInput,
  SearchDatabasesByLFTagsCommandOutput,
} from "../commands/SearchDatabasesByLFTagsCommand";
import { LakeFormationClient } from "../LakeFormationClient";
import type { LakeFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchDatabasesByLFTags: (
  config: LakeFormationPaginationConfiguration,
  input: SearchDatabasesByLFTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchDatabasesByLFTagsCommandOutput, NonNullable<SearchDatabasesByLFTagsCommandOutput["DatabaseList"]>[number]> = createPaginator<
  LakeFormationPaginationConfiguration,
  SearchDatabasesByLFTagsCommandInput,
  SearchDatabasesByLFTagsCommandOutput,
  NonNullable<SearchDatabasesByLFTagsCommandOutput["DatabaseList"]>[number]
>(LakeFormationClient, SearchDatabasesByLFTagsCommand, "NextToken", "NextToken", "MaxResults", "DatabaseList");
