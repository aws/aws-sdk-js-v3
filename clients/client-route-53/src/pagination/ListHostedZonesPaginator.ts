// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHostedZonesCommand,
  ListHostedZonesCommandInput,
  ListHostedZonesCommandOutput,
} from "../commands/ListHostedZonesCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHostedZones: (
  config: Route53PaginationConfiguration,
  input: ListHostedZonesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHostedZonesCommandOutput, NonNullable<ListHostedZonesCommandOutput["HostedZones"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListHostedZonesCommandInput,
  ListHostedZonesCommandOutput,
  NonNullable<ListHostedZonesCommandOutput["HostedZones"]>[number]
>(Route53Client, ListHostedZonesCommand, "Marker", "NextMarker", "MaxItems", "HostedZones");
