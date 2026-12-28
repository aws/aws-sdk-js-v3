// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAnalysisReportResultsCommand,
  GetAnalysisReportResultsCommandInput,
  GetAnalysisReportResultsCommandOutput,
} from "../commands/GetAnalysisReportResultsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAnalysisReportResults: (
  config: NetworkFirewallPaginationConfiguration,
  input: GetAnalysisReportResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAnalysisReportResultsCommandOutput, NonNullable<GetAnalysisReportResultsCommandOutput["AnalysisReportResults"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  GetAnalysisReportResultsCommandInput,
  GetAnalysisReportResultsCommandOutput,
  NonNullable<GetAnalysisReportResultsCommandOutput["AnalysisReportResults"]>[number]
>(NetworkFirewallClient, GetAnalysisReportResultsCommand, "NextToken", "NextToken", "MaxResults", "AnalysisReportResults");
