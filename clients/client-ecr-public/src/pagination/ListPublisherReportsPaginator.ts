// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListPublisherReportsCommandOutput> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  ListPublisherReportsCommandInput,
  ListPublisherReportsCommandOutput
>(ECRPUBLICClient, ListPublisherReportsCommand, "nextToken", "nextToken", "maxResults");
