// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEarthObservationJobsCommand,
  ListEarthObservationJobsCommandInput,
  ListEarthObservationJobsCommandOutput,
} from "../commands/ListEarthObservationJobsCommand";
import { SageMakerGeospatialClient } from "../SageMakerGeospatialClient";
import type { SageMakerGeospatialPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEarthObservationJobs: (
  config: SageMakerGeospatialPaginationConfiguration,
  input: ListEarthObservationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEarthObservationJobsCommandOutput, NonNullable<ListEarthObservationJobsCommandOutput["EarthObservationJobSummaries"]>[number]> = createPaginator<
  SageMakerGeospatialPaginationConfiguration,
  ListEarthObservationJobsCommandInput,
  ListEarthObservationJobsCommandOutput,
  NonNullable<ListEarthObservationJobsCommandOutput["EarthObservationJobSummaries"]>[number]
>(SageMakerGeospatialClient, ListEarthObservationJobsCommand, "NextToken", "NextToken", "", "EarthObservationJobSummaries");
