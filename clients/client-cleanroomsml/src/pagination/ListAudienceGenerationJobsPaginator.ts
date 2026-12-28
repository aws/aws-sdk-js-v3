// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListAudienceGenerationJobsCommand,
  ListAudienceGenerationJobsCommandInput,
  ListAudienceGenerationJobsCommandOutput,
} from "../commands/ListAudienceGenerationJobsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAudienceGenerationJobs: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListAudienceGenerationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAudienceGenerationJobsCommandOutput, NonNullable<ListAudienceGenerationJobsCommandOutput["audienceGenerationJobs"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListAudienceGenerationJobsCommandInput,
  ListAudienceGenerationJobsCommandOutput,
  NonNullable<ListAudienceGenerationJobsCommandOutput["audienceGenerationJobs"]>[number]
>(CleanRoomsMLClient, ListAudienceGenerationJobsCommand, "nextToken", "nextToken", "maxResults", "audienceGenerationJobs");
