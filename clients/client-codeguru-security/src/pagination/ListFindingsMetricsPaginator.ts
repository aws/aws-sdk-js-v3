// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeGuruSecurityClient } from "../CodeGuruSecurityClient";
import {
  ListFindingsMetricsCommand,
  ListFindingsMetricsCommandInput,
  ListFindingsMetricsCommandOutput,
} from "../commands/ListFindingsMetricsCommand";
import type { CodeGuruSecurityPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindingsMetrics: (
  config: CodeGuruSecurityPaginationConfiguration,
  input: ListFindingsMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingsMetricsCommandOutput, NonNullable<ListFindingsMetricsCommandOutput["findingsMetrics"]>[number]> = createPaginator<
  CodeGuruSecurityPaginationConfiguration,
  ListFindingsMetricsCommandInput,
  ListFindingsMetricsCommandOutput,
  NonNullable<ListFindingsMetricsCommandOutput["findingsMetrics"]>[number]
>(CodeGuruSecurityClient, ListFindingsMetricsCommand, "nextToken", "nextToken", "maxResults", "findingsMetrics");
