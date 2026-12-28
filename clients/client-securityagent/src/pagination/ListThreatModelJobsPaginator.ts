// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThreatModelJobsCommand,
  ListThreatModelJobsCommandInput,
  ListThreatModelJobsCommandOutput,
} from "../commands/ListThreatModelJobsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThreatModelJobs: (
  config: SecurityAgentPaginationConfiguration,
  input: ListThreatModelJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThreatModelJobsCommandOutput, NonNullable<ListThreatModelJobsCommandOutput["threatModelJobSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListThreatModelJobsCommandInput,
  ListThreatModelJobsCommandOutput,
  NonNullable<ListThreatModelJobsCommandOutput["threatModelJobSummaries"]>[number]
>(SecurityAgentClient, ListThreatModelJobsCommand, "nextToken", "nextToken", "maxResults", "threatModelJobSummaries");
