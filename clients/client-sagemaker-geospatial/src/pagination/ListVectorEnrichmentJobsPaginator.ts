// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVectorEnrichmentJobsCommand,
  ListVectorEnrichmentJobsCommandInput,
  ListVectorEnrichmentJobsCommandOutput,
} from "../commands/ListVectorEnrichmentJobsCommand";
import { SageMakerGeospatialClient } from "../SageMakerGeospatialClient";
import type { SageMakerGeospatialPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVectorEnrichmentJobs: (
  config: SageMakerGeospatialPaginationConfiguration,
  input: ListVectorEnrichmentJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVectorEnrichmentJobsCommandOutput, NonNullable<ListVectorEnrichmentJobsCommandOutput["VectorEnrichmentJobSummaries"]>[number]> = createPaginator<
  SageMakerGeospatialPaginationConfiguration,
  ListVectorEnrichmentJobsCommandInput,
  ListVectorEnrichmentJobsCommandOutput,
  NonNullable<ListVectorEnrichmentJobsCommandOutput["VectorEnrichmentJobSummaries"]>[number]
>(SageMakerGeospatialClient, ListVectorEnrichmentJobsCommand, "NextToken", "NextToken", "", "VectorEnrichmentJobSummaries");
