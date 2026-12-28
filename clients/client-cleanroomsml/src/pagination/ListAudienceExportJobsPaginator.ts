// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListAudienceExportJobsCommand,
  ListAudienceExportJobsCommandInput,
  ListAudienceExportJobsCommandOutput,
} from "../commands/ListAudienceExportJobsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAudienceExportJobs: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListAudienceExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAudienceExportJobsCommandOutput, NonNullable<ListAudienceExportJobsCommandOutput["audienceExportJobs"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListAudienceExportJobsCommandInput,
  ListAudienceExportJobsCommandOutput,
  NonNullable<ListAudienceExportJobsCommandOutput["audienceExportJobs"]>[number]
>(CleanRoomsMLClient, ListAudienceExportJobsCommand, "nextToken", "nextToken", "maxResults", "audienceExportJobs");
