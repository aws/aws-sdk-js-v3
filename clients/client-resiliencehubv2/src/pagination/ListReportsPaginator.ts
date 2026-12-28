// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListReportsCommand, ListReportsCommandInput, ListReportsCommandOutput } from "../commands/ListReportsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReports: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReportsCommandOutput, NonNullable<ListReportsCommandOutput["reportGenerationResults"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListReportsCommandInput,
  ListReportsCommandOutput,
  NonNullable<ListReportsCommandOutput["reportGenerationResults"]>[number]
>(Resiliencehubv2Client, ListReportsCommand, "nextToken", "nextToken", "maxResults", "reportGenerationResults");
