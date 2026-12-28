// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { QueryCommand, QueryCommandInput, QueryCommandOutput } from "../commands/QueryCommand";
import { TimestreamQueryClient } from "../TimestreamQueryClient";
import type { TimestreamQueryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateQuery: (
  config: TimestreamQueryPaginationConfiguration,
  input: QueryCommandInput,
  ...rest: any[]
) => ItemsPaginator<QueryCommandOutput, NonNullable<QueryCommandOutput["Rows"]>[number]> = createPaginator<
  TimestreamQueryPaginationConfiguration,
  QueryCommandInput,
  QueryCommandOutput,
  NonNullable<QueryCommandOutput["Rows"]>[number]
>(TimestreamQueryClient, QueryCommand, "NextToken", "NextToken", "MaxRows", "Rows");
