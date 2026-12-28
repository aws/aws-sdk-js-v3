// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoverageStatisticsCommand,
  ListCoverageStatisticsCommandInput,
  ListCoverageStatisticsCommandOutput,
} from "../commands/ListCoverageStatisticsCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoverageStatistics: (
  config: Inspector2PaginationConfiguration,
  input: ListCoverageStatisticsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoverageStatisticsCommandOutput, NonNullable<ListCoverageStatisticsCommandOutput["countsByGroup"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListCoverageStatisticsCommandInput,
  ListCoverageStatisticsCommandOutput,
  NonNullable<ListCoverageStatisticsCommandOutput["countsByGroup"]>[number]
>(Inspector2Client, ListCoverageStatisticsCommand, "nextToken", "nextToken", "", "countsByGroup");
