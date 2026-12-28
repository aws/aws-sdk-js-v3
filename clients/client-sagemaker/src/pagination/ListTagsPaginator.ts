// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTagsCommand, ListTagsCommandInput, ListTagsCommandOutput } from "../commands/ListTagsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTags: (
  config: SageMakerPaginationConfiguration,
  input: ListTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagsCommandOutput, NonNullable<ListTagsCommandOutput["Tags"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListTagsCommandInput,
  ListTagsCommandOutput,
  NonNullable<ListTagsCommandOutput["Tags"]>[number]
>(SageMakerClient, ListTagsCommand, "NextToken", "NextToken", "MaxResults", "Tags");
