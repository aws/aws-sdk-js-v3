// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComplianceSummariesCommand,
  ListComplianceSummariesCommandInput,
  ListComplianceSummariesCommandOutput,
} from "../commands/ListComplianceSummariesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComplianceSummaries: (
  config: SSMPaginationConfiguration,
  input: ListComplianceSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComplianceSummariesCommandOutput, NonNullable<ListComplianceSummariesCommandOutput["ComplianceSummaryItems"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListComplianceSummariesCommandInput,
  ListComplianceSummariesCommandOutput,
  NonNullable<ListComplianceSummariesCommandOutput["ComplianceSummaryItems"]>[number]
>(SSMClient, ListComplianceSummariesCommand, "NextToken", "NextToken", "MaxResults", "ComplianceSummaryItems");
