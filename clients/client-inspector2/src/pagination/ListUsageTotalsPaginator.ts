// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUsageTotalsCommand,
  ListUsageTotalsCommandInput,
  ListUsageTotalsCommandOutput,
} from "../commands/ListUsageTotalsCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsageTotals: (
  config: Inspector2PaginationConfiguration,
  input: ListUsageTotalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsageTotalsCommandOutput, NonNullable<ListUsageTotalsCommandOutput["totals"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListUsageTotalsCommandInput,
  ListUsageTotalsCommandOutput,
  NonNullable<ListUsageTotalsCommandOutput["totals"]>[number]
>(Inspector2Client, ListUsageTotalsCommand, "nextToken", "nextToken", "maxResults", "totals");
