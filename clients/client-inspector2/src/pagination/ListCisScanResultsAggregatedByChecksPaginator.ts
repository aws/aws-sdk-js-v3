// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCisScanResultsAggregatedByChecksCommand,
  ListCisScanResultsAggregatedByChecksCommandInput,
  ListCisScanResultsAggregatedByChecksCommandOutput,
} from "../commands/ListCisScanResultsAggregatedByChecksCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCisScanResultsAggregatedByChecks: (
  config: Inspector2PaginationConfiguration,
  input: ListCisScanResultsAggregatedByChecksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCisScanResultsAggregatedByChecksCommandOutput, NonNullable<ListCisScanResultsAggregatedByChecksCommandOutput["checkAggregations"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListCisScanResultsAggregatedByChecksCommandInput,
  ListCisScanResultsAggregatedByChecksCommandOutput,
  NonNullable<ListCisScanResultsAggregatedByChecksCommandOutput["checkAggregations"]>[number]
>(Inspector2Client, ListCisScanResultsAggregatedByChecksCommand, "nextToken", "nextToken", "maxResults", "checkAggregations");
