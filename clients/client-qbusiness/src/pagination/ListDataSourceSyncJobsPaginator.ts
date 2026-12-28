// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSourceSyncJobsCommand,
  ListDataSourceSyncJobsCommandInput,
  ListDataSourceSyncJobsCommandOutput,
} from "../commands/ListDataSourceSyncJobsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSourceSyncJobs: (
  config: QBusinessPaginationConfiguration,
  input: ListDataSourceSyncJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSourceSyncJobsCommandOutput, NonNullable<ListDataSourceSyncJobsCommandOutput["history"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListDataSourceSyncJobsCommandInput,
  ListDataSourceSyncJobsCommandOutput,
  NonNullable<ListDataSourceSyncJobsCommandOutput["history"]>[number]
>(QBusinessClient, ListDataSourceSyncJobsCommand, "nextToken", "nextToken", "maxResults", "history");
