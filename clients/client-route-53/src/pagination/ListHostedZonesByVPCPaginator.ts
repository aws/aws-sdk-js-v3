// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHostedZonesByVPCCommand,
  ListHostedZonesByVPCCommandInput,
  ListHostedZonesByVPCCommandOutput,
} from "../commands/ListHostedZonesByVPCCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHostedZonesByVPC: (
  config: Route53PaginationConfiguration,
  input: ListHostedZonesByVPCCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHostedZonesByVPCCommandOutput, NonNullable<ListHostedZonesByVPCCommandOutput["HostedZoneSummaries"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListHostedZonesByVPCCommandInput,
  ListHostedZonesByVPCCommandOutput,
  NonNullable<ListHostedZonesByVPCCommandOutput["HostedZoneSummaries"]>[number]
>(Route53Client, ListHostedZonesByVPCCommand, "NextToken", "NextToken", "MaxItems", "HostedZoneSummaries");
