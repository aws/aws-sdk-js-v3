// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetFindingHistoryCommand,
  GetFindingHistoryCommandInput,
  GetFindingHistoryCommandOutput,
} from "../commands/GetFindingHistoryCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFindingHistory: (
  config: SecurityHubPaginationConfiguration,
  input: GetFindingHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFindingHistoryCommandOutput, NonNullable<GetFindingHistoryCommandOutput["Records"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetFindingHistoryCommandInput,
  GetFindingHistoryCommandOutput,
  NonNullable<GetFindingHistoryCommandOutput["Records"]>[number]
>(SecurityHubClient, GetFindingHistoryCommand, "NextToken", "NextToken", "MaxResults", "Records");
