// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetConformancePackComplianceSummaryCommand,
  GetConformancePackComplianceSummaryCommandInput,
  GetConformancePackComplianceSummaryCommandOutput,
} from "../commands/GetConformancePackComplianceSummaryCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetConformancePackComplianceSummary: (
  config: ConfigServicePaginationConfiguration,
  input: GetConformancePackComplianceSummaryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetConformancePackComplianceSummaryCommandOutput, NonNullable<GetConformancePackComplianceSummaryCommandOutput["ConformancePackComplianceSummaryList"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  GetConformancePackComplianceSummaryCommandInput,
  GetConformancePackComplianceSummaryCommandOutput,
  NonNullable<GetConformancePackComplianceSummaryCommandOutput["ConformancePackComplianceSummaryList"]>[number]
>(ConfigServiceClient, GetConformancePackComplianceSummaryCommand, "NextToken", "NextToken", "Limit", "ConformancePackComplianceSummaryList");
