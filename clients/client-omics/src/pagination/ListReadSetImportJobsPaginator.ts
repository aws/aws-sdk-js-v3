// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReadSetImportJobsCommand,
  ListReadSetImportJobsCommandInput,
  ListReadSetImportJobsCommandOutput,
} from "../commands/ListReadSetImportJobsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReadSetImportJobs: (
  config: OmicsPaginationConfiguration,
  input: ListReadSetImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReadSetImportJobsCommandOutput, NonNullable<ListReadSetImportJobsCommandOutput["importJobs"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListReadSetImportJobsCommandInput,
  ListReadSetImportJobsCommandOutput,
  NonNullable<ListReadSetImportJobsCommandOutput["importJobs"]>[number]
>(OmicsClient, ListReadSetImportJobsCommand, "nextToken", "nextToken", "maxResults", "importJobs");
