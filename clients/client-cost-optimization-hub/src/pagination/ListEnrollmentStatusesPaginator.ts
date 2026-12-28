// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnrollmentStatusesCommand,
  ListEnrollmentStatusesCommandInput,
  ListEnrollmentStatusesCommandOutput,
} from "../commands/ListEnrollmentStatusesCommand";
import { CostOptimizationHubClient } from "../CostOptimizationHubClient";
import type { CostOptimizationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnrollmentStatuses: (
  config: CostOptimizationHubPaginationConfiguration,
  input: ListEnrollmentStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnrollmentStatusesCommandOutput, NonNullable<ListEnrollmentStatusesCommandOutput["items"]>[number]> = createPaginator<
  CostOptimizationHubPaginationConfiguration,
  ListEnrollmentStatusesCommandInput,
  ListEnrollmentStatusesCommandOutput,
  NonNullable<ListEnrollmentStatusesCommandOutput["items"]>[number]
>(CostOptimizationHubClient, ListEnrollmentStatusesCommand, "nextToken", "nextToken", "maxResults", "items");
