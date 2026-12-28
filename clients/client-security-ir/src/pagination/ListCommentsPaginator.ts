// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCommentsCommand,
  ListCommentsCommandInput,
  ListCommentsCommandOutput,
} from "../commands/ListCommentsCommand";
import { SecurityIRClient } from "../SecurityIRClient";
import type { SecurityIRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComments: (
  config: SecurityIRPaginationConfiguration,
  input: ListCommentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommentsCommandOutput, NonNullable<ListCommentsCommandOutput["items"]>[number]> = createPaginator<
  SecurityIRPaginationConfiguration,
  ListCommentsCommandInput,
  ListCommentsCommandOutput,
  NonNullable<ListCommentsCommandOutput["items"]>[number]
>(SecurityIRClient, ListCommentsCommand, "nextToken", "nextToken", "maxResults", "items");
