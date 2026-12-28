// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListJobRunsCommand, ListJobRunsCommandInput, ListJobRunsCommandOutput } from "../commands/ListJobRunsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobRuns: (
  config: DataZonePaginationConfiguration,
  input: ListJobRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobRunsCommandOutput, NonNullable<ListJobRunsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListJobRunsCommandInput,
  ListJobRunsCommandOutput,
  NonNullable<ListJobRunsCommandOutput["items"]>[number]
>(DataZoneClient, ListJobRunsCommand, "nextToken", "nextToken", "maxResults", "items");
