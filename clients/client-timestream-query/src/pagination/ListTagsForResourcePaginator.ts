// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTagsForResourceCommand,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "../commands/ListTagsForResourceCommand";
import { TimestreamQueryClient } from "../TimestreamQueryClient";
import type { TimestreamQueryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTagsForResource: (
  config: TimestreamQueryPaginationConfiguration,
  input: ListTagsForResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagsForResourceCommandOutput, NonNullable<ListTagsForResourceCommandOutput["Tags"]>[number]> = createPaginator<
  TimestreamQueryPaginationConfiguration,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
  NonNullable<ListTagsForResourceCommandOutput["Tags"]>[number]
>(TimestreamQueryClient, ListTagsForResourceCommand, "NextToken", "NextToken", "MaxResults", "Tags");
