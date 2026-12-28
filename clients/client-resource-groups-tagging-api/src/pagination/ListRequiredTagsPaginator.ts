// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRequiredTagsCommand,
  ListRequiredTagsCommandInput,
  ListRequiredTagsCommandOutput,
} from "../commands/ListRequiredTagsCommand";
import { ResourceGroupsTaggingAPIClient } from "../ResourceGroupsTaggingAPIClient";
import type { ResourceGroupsTaggingAPIPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRequiredTags: (
  config: ResourceGroupsTaggingAPIPaginationConfiguration,
  input: ListRequiredTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRequiredTagsCommandOutput, NonNullable<ListRequiredTagsCommandOutput["RequiredTags"]>[number]> = createPaginator<
  ResourceGroupsTaggingAPIPaginationConfiguration,
  ListRequiredTagsCommandInput,
  ListRequiredTagsCommandOutput,
  NonNullable<ListRequiredTagsCommandOutput["RequiredTags"]>[number]
>(ResourceGroupsTaggingAPIClient, ListRequiredTagsCommand, "NextToken", "NextToken", "MaxResults", "RequiredTags");
