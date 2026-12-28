// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPublisherReportsCommand,
  ListPublisherReportsCommandInput,
  ListPublisherReportsCommandOutput,
} from "../commands/ListPublisherReportsCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPublisherReports: (
  config: ECRPUBLICPaginationConfiguration,
  input: ListPublisherReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPublisherReportsCommandOutput, NonNullable<ListPublisherReportsCommandOutput["reports"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  ListPublisherReportsCommandInput,
  ListPublisherReportsCommandOutput,
  NonNullable<ListPublisherReportsCommandOutput["reports"]>[number]
>(ECRPUBLICClient, ListPublisherReportsCommand, "nextToken", "nextToken", "maxResults", "reports");
