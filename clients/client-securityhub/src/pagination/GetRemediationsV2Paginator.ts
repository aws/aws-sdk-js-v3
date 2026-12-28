// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetRemediationsV2Command,
  GetRemediationsV2CommandInput,
  GetRemediationsV2CommandOutput,
} from "../commands/GetRemediationsV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetRemediationsV2: (
  config: SecurityHubPaginationConfiguration,
  input: GetRemediationsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<GetRemediationsV2CommandOutput, NonNullable<GetRemediationsV2CommandOutput["Items"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetRemediationsV2CommandInput,
  GetRemediationsV2CommandOutput,
  NonNullable<GetRemediationsV2CommandOutput["Items"]>[number]
>(SecurityHubClient, GetRemediationsV2Command, "NextToken", "NextToken", "MaxResults", "Items");
