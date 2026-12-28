// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetComplianceSummaryCommand,
  GetComplianceSummaryCommandInput,
  GetComplianceSummaryCommandOutput,
} from "../commands/GetComplianceSummaryCommand";
import { ResourceGroupsTaggingAPIClient } from "../ResourceGroupsTaggingAPIClient";
import type { ResourceGroupsTaggingAPIPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetComplianceSummary: (
  config: ResourceGroupsTaggingAPIPaginationConfiguration,
  input: GetComplianceSummaryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetComplianceSummaryCommandOutput, NonNullable<GetComplianceSummaryCommandOutput["SummaryList"]>[number]> = createPaginator<
  ResourceGroupsTaggingAPIPaginationConfiguration,
  GetComplianceSummaryCommandInput,
  GetComplianceSummaryCommandOutput,
  NonNullable<GetComplianceSummaryCommandOutput["SummaryList"]>[number]
>(ResourceGroupsTaggingAPIClient, GetComplianceSummaryCommand, "PaginationToken", "PaginationToken", "MaxResults", "SummaryList");
