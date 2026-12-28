// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetFindingsV2Command,
  GetFindingsV2CommandInput,
  GetFindingsV2CommandOutput,
} from "../commands/GetFindingsV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFindingsV2: (
  config: SecurityHubPaginationConfiguration,
  input: GetFindingsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFindingsV2CommandOutput, NonNullable<GetFindingsV2CommandOutput["Findings"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetFindingsV2CommandInput,
  GetFindingsV2CommandOutput,
  NonNullable<GetFindingsV2CommandOutput["Findings"]>[number]
>(SecurityHubClient, GetFindingsV2Command, "NextToken", "NextToken", "MaxResults", "Findings");
