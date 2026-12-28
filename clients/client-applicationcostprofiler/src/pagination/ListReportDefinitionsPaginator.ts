// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationCostProfilerClient } from "../ApplicationCostProfilerClient";
import {
  ListReportDefinitionsCommand,
  ListReportDefinitionsCommandInput,
  ListReportDefinitionsCommandOutput,
} from "../commands/ListReportDefinitionsCommand";
import type { ApplicationCostProfilerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReportDefinitions: (
  config: ApplicationCostProfilerPaginationConfiguration,
  input: ListReportDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReportDefinitionsCommandOutput, NonNullable<ListReportDefinitionsCommandOutput["reportDefinitions"]>[number]> = createPaginator<
  ApplicationCostProfilerPaginationConfiguration,
  ListReportDefinitionsCommandInput,
  ListReportDefinitionsCommandOutput,
  NonNullable<ListReportDefinitionsCommandOutput["reportDefinitions"]>[number]
>(ApplicationCostProfilerClient, ListReportDefinitionsCommand, "nextToken", "nextToken", "maxResults", "reportDefinitions");
