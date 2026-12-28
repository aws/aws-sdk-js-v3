// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudTrailClient } from "../CloudTrailClient";
import { ListTagsCommand, ListTagsCommandInput, ListTagsCommandOutput } from "../commands/ListTagsCommand";
import type { CloudTrailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTags: (
  config: CloudTrailPaginationConfiguration,
  input: ListTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagsCommandOutput, NonNullable<ListTagsCommandOutput["ResourceTagList"]>[number]> = createPaginator<
  CloudTrailPaginationConfiguration,
  ListTagsCommandInput,
  ListTagsCommandOutput,
  NonNullable<ListTagsCommandOutput["ResourceTagList"]>[number]
>(CloudTrailClient, ListTagsCommand, "NextToken", "NextToken", "", "ResourceTagList");
