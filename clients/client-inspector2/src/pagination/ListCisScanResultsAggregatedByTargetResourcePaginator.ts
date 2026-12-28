// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCisScanResultsAggregatedByTargetResourceCommand,
  ListCisScanResultsAggregatedByTargetResourceCommandInput,
  ListCisScanResultsAggregatedByTargetResourceCommandOutput,
} from "../commands/ListCisScanResultsAggregatedByTargetResourceCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCisScanResultsAggregatedByTargetResource: (
  config: Inspector2PaginationConfiguration,
  input: ListCisScanResultsAggregatedByTargetResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCisScanResultsAggregatedByTargetResourceCommandOutput, NonNullable<ListCisScanResultsAggregatedByTargetResourceCommandOutput["targetResourceAggregations"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListCisScanResultsAggregatedByTargetResourceCommandInput,
  ListCisScanResultsAggregatedByTargetResourceCommandOutput,
  NonNullable<ListCisScanResultsAggregatedByTargetResourceCommandOutput["targetResourceAggregations"]>[number]
>(Inspector2Client, ListCisScanResultsAggregatedByTargetResourceCommand, "nextToken", "nextToken", "maxResults", "targetResourceAggregations");
