// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAssessmentCommand,
  DescribeAssessmentCommandInput,
  DescribeAssessmentCommandOutput,
} from "../commands/DescribeAssessmentCommand";
import { MarketplaceCatalogClient } from "../MarketplaceCatalogClient";
import type { MarketplaceCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAssessment: (
  config: MarketplaceCatalogPaginationConfiguration,
  input: DescribeAssessmentCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAssessmentCommandOutput, NonNullable<DescribeAssessmentCommandOutput["ControlAssessments"]>[number]> = createPaginator<
  MarketplaceCatalogPaginationConfiguration,
  DescribeAssessmentCommandInput,
  DescribeAssessmentCommandOutput,
  NonNullable<DescribeAssessmentCommandOutput["ControlAssessments"]>[number]
>(MarketplaceCatalogClient, DescribeAssessmentCommand, "NextToken", "NextToken", "MaxResults", "ControlAssessments");
