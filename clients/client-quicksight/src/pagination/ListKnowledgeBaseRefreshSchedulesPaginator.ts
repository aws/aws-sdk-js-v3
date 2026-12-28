// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListKnowledgeBaseRefreshSchedulesCommand,
  ListKnowledgeBaseRefreshSchedulesCommandInput,
  ListKnowledgeBaseRefreshSchedulesCommandOutput,
} from "../commands/ListKnowledgeBaseRefreshSchedulesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKnowledgeBaseRefreshSchedules: (
  config: QuickSightPaginationConfiguration,
  input: ListKnowledgeBaseRefreshSchedulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKnowledgeBaseRefreshSchedulesCommandOutput, NonNullable<ListKnowledgeBaseRefreshSchedulesCommandOutput["ScheduleSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListKnowledgeBaseRefreshSchedulesCommandInput,
  ListKnowledgeBaseRefreshSchedulesCommandOutput,
  NonNullable<ListKnowledgeBaseRefreshSchedulesCommandOutput["ScheduleSummaries"]>[number]
>(QuickSightClient, ListKnowledgeBaseRefreshSchedulesCommand, "NextToken", "NextToken", "MaxResults", "ScheduleSummaries");
