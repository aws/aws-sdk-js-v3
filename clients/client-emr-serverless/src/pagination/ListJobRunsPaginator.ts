// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListJobRunsCommand, ListJobRunsCommandInput, ListJobRunsCommandOutput } from "../commands/ListJobRunsCommand";
import { EMRServerlessClient } from "../EMRServerlessClient";
import type { EMRServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobRuns: (
  config: EMRServerlessPaginationConfiguration,
  input: ListJobRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobRunsCommandOutput, NonNullable<ListJobRunsCommandOutput["jobRuns"]>[number]> = createPaginator<
  EMRServerlessPaginationConfiguration,
  ListJobRunsCommandInput,
  ListJobRunsCommandOutput,
  NonNullable<ListJobRunsCommandOutput["jobRuns"]>[number]
>(EMRServerlessClient, ListJobRunsCommand, "nextToken", "nextToken", "maxResults", "jobRuns");
