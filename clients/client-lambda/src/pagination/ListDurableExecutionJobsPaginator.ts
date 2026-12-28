// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDurableExecutionJobsCommand,
  ListDurableExecutionJobsCommandInput,
  ListDurableExecutionJobsCommandOutput,
} from "../commands/ListDurableExecutionJobsCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDurableExecutionJobs: (
  config: LambdaPaginationConfiguration,
  input: ListDurableExecutionJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDurableExecutionJobsCommandOutput, NonNullable<ListDurableExecutionJobsCommandOutput["Jobs"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListDurableExecutionJobsCommandInput,
  ListDurableExecutionJobsCommandOutput,
  NonNullable<ListDurableExecutionJobsCommandOutput["Jobs"]>[number]
>(LambdaClient, ListDurableExecutionJobsCommand, "Marker", "NextMarker", "MaxItems", "Jobs");
