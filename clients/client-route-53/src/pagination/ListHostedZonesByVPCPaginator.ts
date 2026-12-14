// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListHostedZonesByVPCCommandOutput> = createPaginator<
  Route53PaginationConfiguration,
  ListHostedZonesByVPCCommandInput,
  ListHostedZonesByVPCCommandOutput
>(Route53Client, ListHostedZonesByVPCCommand, "NextToken", "NextToken", "MaxItems");
