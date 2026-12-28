// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTagsForResourceCommand,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "../commands/ListTagsForResourceCommand";
import { KeyspacesClient } from "../KeyspacesClient";
import type { KeyspacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTagsForResource: (
  config: KeyspacesPaginationConfiguration,
  input: ListTagsForResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagsForResourceCommandOutput, NonNullable<ListTagsForResourceCommandOutput["tags"]>[number]> = createPaginator<
  KeyspacesPaginationConfiguration,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
  NonNullable<ListTagsForResourceCommandOutput["tags"]>[number]
>(KeyspacesClient, ListTagsForResourceCommand, "nextToken", "nextToken", "maxResults", "tags");
