// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListJobsCommand, ListJobsCommandInput, ListJobsCommandOutput } from "../commands/ListJobsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobs: (
  config: IoTPaginationConfiguration,
  input: ListJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["jobs"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListJobsCommandInput,
  ListJobsCommandOutput,
  NonNullable<ListJobsCommandOutput["jobs"]>[number]
>(IoTClient, ListJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
