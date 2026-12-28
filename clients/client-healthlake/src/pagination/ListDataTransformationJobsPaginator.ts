// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataTransformationJobsCommand,
  ListDataTransformationJobsCommandInput,
  ListDataTransformationJobsCommandOutput,
} from "../commands/ListDataTransformationJobsCommand";
import { HealthLakeClient } from "../HealthLakeClient";
import type { HealthLakePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataTransformationJobs: (
  config: HealthLakePaginationConfiguration,
  input: ListDataTransformationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataTransformationJobsCommandOutput, NonNullable<ListDataTransformationJobsCommandOutput["Items"]>[number]> = createPaginator<
  HealthLakePaginationConfiguration,
  ListDataTransformationJobsCommandInput,
  ListDataTransformationJobsCommandOutput,
  NonNullable<ListDataTransformationJobsCommandOutput["Items"]>[number]
>(HealthLakeClient, ListDataTransformationJobsCommand, "NextToken", "NextToken", "MaxResults", "Items");
