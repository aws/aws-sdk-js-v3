// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExportJobsV2Command,
  ListExportJobsV2CommandInput,
  ListExportJobsV2CommandOutput,
} from "../commands/ListExportJobsV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExportJobsV2: (
  config: SecurityHubPaginationConfiguration,
  input: ListExportJobsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExportJobsV2CommandOutput, NonNullable<ListExportJobsV2CommandOutput["Items"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListExportJobsV2CommandInput,
  ListExportJobsV2CommandOutput,
  NonNullable<ListExportJobsV2CommandOutput["Items"]>[number]
>(SecurityHubClient, ListExportJobsV2Command, "NextToken", "NextToken", "MaxResults", "Items");
