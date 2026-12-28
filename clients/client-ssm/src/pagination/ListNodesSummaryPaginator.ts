// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNodesSummaryCommand,
  ListNodesSummaryCommandInput,
  ListNodesSummaryCommandOutput,
} from "../commands/ListNodesSummaryCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNodesSummary: (
  config: SSMPaginationConfiguration,
  input: ListNodesSummaryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNodesSummaryCommandOutput, NonNullable<ListNodesSummaryCommandOutput["Summary"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListNodesSummaryCommandInput,
  ListNodesSummaryCommandOutput,
  NonNullable<ListNodesSummaryCommandOutput["Summary"]>[number]
>(SSMClient, ListNodesSummaryCommand, "NextToken", "NextToken", "MaxResults", "Summary");
