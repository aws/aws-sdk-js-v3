// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSoftwareResourcesV2Command,
  GetSoftwareResourcesV2CommandInput,
  GetSoftwareResourcesV2CommandOutput,
} from "../commands/GetSoftwareResourcesV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSoftwareResourcesV2: (
  config: SecurityHubPaginationConfiguration,
  input: GetSoftwareResourcesV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSoftwareResourcesV2CommandOutput, NonNullable<GetSoftwareResourcesV2CommandOutput["SoftwareResources"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetSoftwareResourcesV2CommandInput,
  GetSoftwareResourcesV2CommandOutput,
  NonNullable<GetSoftwareResourcesV2CommandOutput["SoftwareResources"]>[number]
>(SecurityHubClient, GetSoftwareResourcesV2Command, "NextToken", "NextToken", "MaxResults", "SoftwareResources");
