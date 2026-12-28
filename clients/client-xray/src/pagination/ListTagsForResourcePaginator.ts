// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTagsForResourceCommand,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "../commands/ListTagsForResourceCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTagsForResource: (
  config: XRayPaginationConfiguration,
  input: ListTagsForResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagsForResourceCommandOutput, NonNullable<ListTagsForResourceCommandOutput["Tags"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
  NonNullable<ListTagsForResourceCommandOutput["Tags"]>[number]
>(XRayClient, ListTagsForResourceCommand, "NextToken", "NextToken", "", "Tags");
