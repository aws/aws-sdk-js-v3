// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListJobRunsCommand, ListJobRunsCommandInput, ListJobRunsCommandOutput } from "../commands/ListJobRunsCommand";
import { DataBrewClient } from "../DataBrewClient";
import type { DataBrewPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobRuns: (
  config: DataBrewPaginationConfiguration,
  input: ListJobRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobRunsCommandOutput, NonNullable<ListJobRunsCommandOutput["JobRuns"]>[number]> = createPaginator<
  DataBrewPaginationConfiguration,
  ListJobRunsCommandInput,
  ListJobRunsCommandOutput,
  NonNullable<ListJobRunsCommandOutput["JobRuns"]>[number]
>(DataBrewClient, ListJobRunsCommand, "NextToken", "NextToken", "MaxResults", "JobRuns");
