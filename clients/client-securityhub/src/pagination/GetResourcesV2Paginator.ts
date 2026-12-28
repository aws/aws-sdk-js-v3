// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetResourcesV2Command,
  GetResourcesV2CommandInput,
  GetResourcesV2CommandOutput,
} from "../commands/GetResourcesV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResourcesV2: (
  config: SecurityHubPaginationConfiguration,
  input: GetResourcesV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourcesV2CommandOutput, NonNullable<GetResourcesV2CommandOutput["Resources"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetResourcesV2CommandInput,
  GetResourcesV2CommandOutput,
  NonNullable<GetResourcesV2CommandOutput["Resources"]>[number]
>(SecurityHubClient, GetResourcesV2Command, "NextToken", "NextToken", "MaxResults", "Resources");
