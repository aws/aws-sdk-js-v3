// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetNetworkInsightsAccessScopeAnalysisFindingsCommand,
  GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
  GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput,
} from "../commands/GetNetworkInsightsAccessScopeAnalysisFindingsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetNetworkInsightsAccessScopeAnalysisFindings: (
  config: EC2PaginationConfiguration,
  input: GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput, NonNullable<GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput["AnalysisFindings"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
  GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput,
  NonNullable<GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput["AnalysisFindings"]>[number]
>(EC2Client, GetNetworkInsightsAccessScopeAnalysisFindingsCommand, "NextToken", "NextToken", "MaxResults", "AnalysisFindings");
