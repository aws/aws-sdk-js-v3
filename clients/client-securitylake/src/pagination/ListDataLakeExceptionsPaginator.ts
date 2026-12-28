// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataLakeExceptionsCommand,
  ListDataLakeExceptionsCommandInput,
  ListDataLakeExceptionsCommandOutput,
} from "../commands/ListDataLakeExceptionsCommand";
import { SecurityLakeClient } from "../SecurityLakeClient";
import type { SecurityLakePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataLakeExceptions: (
  config: SecurityLakePaginationConfiguration,
  input: ListDataLakeExceptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataLakeExceptionsCommandOutput, NonNullable<ListDataLakeExceptionsCommandOutput["exceptions"]>[number]> = createPaginator<
  SecurityLakePaginationConfiguration,
  ListDataLakeExceptionsCommandInput,
  ListDataLakeExceptionsCommandOutput,
  NonNullable<ListDataLakeExceptionsCommandOutput["exceptions"]>[number]
>(SecurityLakeClient, ListDataLakeExceptionsCommand, "nextToken", "nextToken", "maxResults", "exceptions");
