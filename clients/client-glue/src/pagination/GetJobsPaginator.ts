// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetJobsCommand, GetJobsCommandInput, GetJobsCommandOutput } from "../commands/GetJobsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetJobs: (
  config: GluePaginationConfiguration,
  input: GetJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetJobsCommandOutput, NonNullable<GetJobsCommandOutput["Jobs"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  GetJobsCommandInput,
  GetJobsCommandOutput,
  NonNullable<GetJobsCommandOutput["Jobs"]>[number]
>(GlueClient, GetJobsCommand, "NextToken", "NextToken", "MaxResults", "Jobs");
