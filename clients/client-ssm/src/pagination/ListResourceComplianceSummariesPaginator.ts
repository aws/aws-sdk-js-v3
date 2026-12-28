// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceComplianceSummariesCommand,
  ListResourceComplianceSummariesCommandInput,
  ListResourceComplianceSummariesCommandOutput,
} from "../commands/ListResourceComplianceSummariesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceComplianceSummaries: (
  config: SSMPaginationConfiguration,
  input: ListResourceComplianceSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceComplianceSummariesCommandOutput, NonNullable<ListResourceComplianceSummariesCommandOutput["ResourceComplianceSummaryItems"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListResourceComplianceSummariesCommandInput,
  ListResourceComplianceSummariesCommandOutput,
  NonNullable<ListResourceComplianceSummariesCommandOutput["ResourceComplianceSummaryItems"]>[number]
>(SSMClient, ListResourceComplianceSummariesCommand, "NextToken", "NextToken", "MaxResults", "ResourceComplianceSummaryItems");
