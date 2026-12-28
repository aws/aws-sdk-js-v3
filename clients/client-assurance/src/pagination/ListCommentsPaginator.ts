// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListCommentsCommand,
  ListCommentsCommandInput,
  ListCommentsCommandOutput,
} from "../commands/ListCommentsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComments: (
  config: AssurancePaginationConfiguration,
  input: ListCommentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommentsCommandOutput, NonNullable<ListCommentsCommandOutput["comments"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListCommentsCommandInput,
  ListCommentsCommandOutput,
  NonNullable<ListCommentsCommandOutput["comments"]>[number]
>(AssuranceClient, ListCommentsCommand, "nextToken", "nextToken", "maxResults", "comments");
