// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListJobsCommand, ListJobsCommandInput, ListJobsCommandOutput } from "../commands/ListJobsCommand";
import { GlacierClient } from "../GlacierClient";
import type { GlacierPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobs: (
  config: GlacierPaginationConfiguration,
  input: ListJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["JobList"]>[number]> = createPaginator<
  GlacierPaginationConfiguration,
  ListJobsCommandInput,
  ListJobsCommandOutput,
  NonNullable<ListJobsCommandOutput["JobList"]>[number]
>(GlacierClient, ListJobsCommand, "marker", "Marker", "limit", "JobList");
