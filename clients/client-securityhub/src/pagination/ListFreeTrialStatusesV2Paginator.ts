// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFreeTrialStatusesV2Command,
  ListFreeTrialStatusesV2CommandInput,
  ListFreeTrialStatusesV2CommandOutput,
} from "../commands/ListFreeTrialStatusesV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFreeTrialStatusesV2: (
  config: SecurityHubPaginationConfiguration,
  input: ListFreeTrialStatusesV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFreeTrialStatusesV2CommandOutput, NonNullable<ListFreeTrialStatusesV2CommandOutput["AccountFreeTrialStatuses"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListFreeTrialStatusesV2CommandInput,
  ListFreeTrialStatusesV2CommandOutput,
  NonNullable<ListFreeTrialStatusesV2CommandOutput["AccountFreeTrialStatuses"]>[number]
>(SecurityHubClient, ListFreeTrialStatusesV2Command, "NextToken", "NextToken", "MaxResults", "AccountFreeTrialStatuses");
