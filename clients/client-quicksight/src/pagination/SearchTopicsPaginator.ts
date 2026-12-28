// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchTopicsCommand,
  SearchTopicsCommandInput,
  SearchTopicsCommandOutput,
} from "../commands/SearchTopicsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchTopics: (
  config: QuickSightPaginationConfiguration,
  input: SearchTopicsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchTopicsCommandOutput, NonNullable<SearchTopicsCommandOutput["TopicSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchTopicsCommandInput,
  SearchTopicsCommandOutput,
  NonNullable<SearchTopicsCommandOutput["TopicSummaryList"]>[number]
>(QuickSightClient, SearchTopicsCommand, "NextToken", "NextToken", "MaxResults", "TopicSummaryList");
