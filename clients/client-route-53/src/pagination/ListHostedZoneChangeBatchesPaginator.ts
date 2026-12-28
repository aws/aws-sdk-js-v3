// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHostedZoneChangeBatchesCommand,
  ListHostedZoneChangeBatchesCommandInput,
  ListHostedZoneChangeBatchesCommandOutput,
} from "../commands/ListHostedZoneChangeBatchesCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHostedZoneChangeBatches: (
  config: Route53PaginationConfiguration,
  input: ListHostedZoneChangeBatchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHostedZoneChangeBatchesCommandOutput, NonNullable<ListHostedZoneChangeBatchesCommandOutput["ChangeBatchSummaries"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListHostedZoneChangeBatchesCommandInput,
  ListHostedZoneChangeBatchesCommandOutput,
  NonNullable<ListHostedZoneChangeBatchesCommandOutput["ChangeBatchSummaries"]>[number]
>(Route53Client, ListHostedZoneChangeBatchesCommand, "NextToken", "NextToken", "MaxResults", "ChangeBatchSummaries");
