// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReadSetExportJobsCommand,
  ListReadSetExportJobsCommandInput,
  ListReadSetExportJobsCommandOutput,
} from "../commands/ListReadSetExportJobsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReadSetExportJobs: (
  config: OmicsPaginationConfiguration,
  input: ListReadSetExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReadSetExportJobsCommandOutput, NonNullable<ListReadSetExportJobsCommandOutput["exportJobs"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListReadSetExportJobsCommandInput,
  ListReadSetExportJobsCommandOutput,
  NonNullable<ListReadSetExportJobsCommandOutput["exportJobs"]>[number]
>(OmicsClient, ListReadSetExportJobsCommand, "nextToken", "nextToken", "maxResults", "exportJobs");
