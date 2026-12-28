// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAnalysisReportsCommand,
  ListAnalysisReportsCommandInput,
  ListAnalysisReportsCommandOutput,
} from "../commands/ListAnalysisReportsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalysisReports: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListAnalysisReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalysisReportsCommandOutput, NonNullable<ListAnalysisReportsCommandOutput["AnalysisReports"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListAnalysisReportsCommandInput,
  ListAnalysisReportsCommandOutput,
  NonNullable<ListAnalysisReportsCommandOutput["AnalysisReports"]>[number]
>(NetworkFirewallClient, ListAnalysisReportsCommand, "NextToken", "NextToken", "MaxResults", "AnalysisReports");
