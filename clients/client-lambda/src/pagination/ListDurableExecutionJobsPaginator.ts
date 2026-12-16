// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListDurableExecutionJobsCommandOutput> = createPaginator<
  LambdaPaginationConfiguration,
  ListDurableExecutionJobsCommandInput,
  ListDurableExecutionJobsCommandOutput
>(LambdaClient, ListDurableExecutionJobsCommand, "Marker", "NextMarker", "MaxItems");
