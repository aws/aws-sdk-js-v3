// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListScheduledQueriesCommand,
  ListScheduledQueriesCommandInput,
  ListScheduledQueriesCommandOutput,
} from "../commands/ListScheduledQueriesCommand";
import { TimestreamQueryClient } from "../TimestreamQueryClient";
import type { TimestreamQueryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScheduledQueries: (
  config: TimestreamQueryPaginationConfiguration,
  input: ListScheduledQueriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScheduledQueriesCommandOutput, NonNullable<ListScheduledQueriesCommandOutput["ScheduledQueries"]>[number]> = createPaginator<
  TimestreamQueryPaginationConfiguration,
  ListScheduledQueriesCommandInput,
  ListScheduledQueriesCommandOutput,
  NonNullable<ListScheduledQueriesCommandOutput["ScheduledQueries"]>[number]
>(TimestreamQueryClient, ListScheduledQueriesCommand, "NextToken", "NextToken", "MaxResults", "ScheduledQueries");
