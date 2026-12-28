// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetJobRunsCommand, GetJobRunsCommandInput, GetJobRunsCommandOutput } from "../commands/GetJobRunsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetJobRuns: (
  config: GluePaginationConfiguration,
  input: GetJobRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetJobRunsCommandOutput, NonNullable<GetJobRunsCommandOutput["JobRuns"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  GetJobRunsCommandInput,
  GetJobRunsCommandOutput,
  NonNullable<GetJobRunsCommandOutput["JobRuns"]>[number]
>(GlueClient, GetJobRunsCommand, "NextToken", "NextToken", "MaxResults", "JobRuns");
