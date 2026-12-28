// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListJobRunsCommand, ListJobRunsCommandInput, ListJobRunsCommandOutput } from "../commands/ListJobRunsCommand";
import { EMRContainersClient } from "../EMRContainersClient";
import type { EMRContainersPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobRuns: (
  config: EMRContainersPaginationConfiguration,
  input: ListJobRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobRunsCommandOutput, NonNullable<ListJobRunsCommandOutput["jobRuns"]>[number]> = createPaginator<
  EMRContainersPaginationConfiguration,
  ListJobRunsCommandInput,
  ListJobRunsCommandOutput,
  NonNullable<ListJobRunsCommandOutput["jobRuns"]>[number]
>(EMRContainersClient, ListJobRunsCommand, "nextToken", "nextToken", "maxResults", "jobRuns");
